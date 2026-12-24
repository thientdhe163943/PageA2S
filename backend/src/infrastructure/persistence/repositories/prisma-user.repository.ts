import { Injectable } from '@nestjs/common';
import { User } from '../../../domain/entities/user.entity.js';
import type { UserRole } from '../../../domain/enums/user-role.enum.js';
import type {
  CreateUserData,
  UpdateUserData,
  UserListQuery,
  UserListResult,
  UserRepository,
} from '../../../domain/repositories/user.repository.js';
import { Prisma, type User as UserRecord } from '../prisma/generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

const toEntity = (r: UserRecord): User => new User({ ...r, role: r.role as UserRole });

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { id } });
    return record && toEntity(record);
  }

  async findByEmail(email: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({ where: { email } });
    return record && toEntity(record);
  }

  async findMany(q: UserListQuery): Promise<UserListResult> {
    const contains = q.search && {
      contains: q.search,
      mode: 'insensitive' as const,
    };
    const where: Prisma.UserWhereInput = {
      role: q.role,
      isActive: q.isActive,
      ...(contains && { OR: [{ fullName: contains }, { email: contains }] }),
    };
    const [records, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip: q.skip,
        take: q.take,
        // Thêm id để thứ tự ổn định giữa các trang khi giá trị sắp xếp trùng nhau.
        orderBy: [{ [q.sortBy]: q.sortOrder }, { id: 'asc' }],
      }),
      this.prisma.user.count({ where }),
    ]);
    return { data: records.map(toEntity), total };
  }

  async create(data: CreateUserData): Promise<User | null> {
    try {
      return toEntity(await this.prisma.user.create({ data }));
    } catch (error) {
      // P2002: vi phạm unique. Bảng users chỉ có email là unique ngoài khóa chính.
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') return null;
      throw error;
    }
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    return toEntity(await this.prisma.user.update({ where: { id }, data }));
  }

  async incrementFailedLogin(id: string): Promise<number> {
    const record = await this.prisma.user.update({
      where: { id },
      data: { failedLoginCount: { increment: 1 } },
      select: { failedLoginCount: true },
    });
    return record.failedLoginCount;
  }
}
