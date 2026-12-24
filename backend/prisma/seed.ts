/** Tạo tài khoản admin đầu tiên. Chạy lại nhiều lần không ghi đè tài khoản đã có. */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import { normalizeEmail } from '../src/domain/value-objects/email.vo.js';
import { PasswordPolicy } from '../src/domain/value-objects/password-policy.vo.js';
import { PrismaClient } from '../src/infrastructure/persistence/prisma/generated/client.js';

const email = normalizeEmail(process.env.SEED_ADMIN_EMAIL ?? '');
const password = process.env.SEED_ADMIN_PASSWORD ?? '';
if (!email.includes('@') || !PasswordPolicy.isSatisfiedBy(password)) {
  throw new Error('Hãy đặt SEED_ADMIN_EMAIL và SEED_ADMIN_PASSWORD hợp lệ trong .env');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
try {
  if (await prisma.user.findUnique({ where: { email } })) {
    console.log(`Đã có tài khoản ${email}, bỏ qua.`);
  } else {
    await prisma.user.create({
      data: {
        email,
        fullName: 'Quản trị viên',
        role: 'ADMIN',
        passwordHash: await bcrypt.hash(password, 12),
        mustChangePassword: true,
      },
    });
    console.log(`Đã tạo admin ${email}.`);
  }
} finally {
  await prisma.$disconnect();
}
