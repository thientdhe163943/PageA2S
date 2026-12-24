import { randomUUID } from 'node:crypto';
import { Article, type ArticleProps } from '../../src/domain/entities/article.entity.js';
import { Consultation, type ConsultationProps } from '../../src/domain/entities/consultation.entity.js';
import { MediaAsset } from '../../src/domain/entities/media-asset.entity.js';
import { RefreshToken } from '../../src/domain/entities/refresh-token.entity.js';
import { User, type UserProps } from '../../src/domain/entities/user.entity.js';
import { ArticleCategory } from '../../src/domain/enums/article-category.enum.js';
import { ArticleStatus } from '../../src/domain/enums/article-status.enum.js';
import { ConsultationStatus } from '../../src/domain/enums/consultation-status.enum.js';
import type { RevokeReason } from '../../src/domain/enums/revoke-reason.enum.js';
import { UserRole } from '../../src/domain/enums/user-role.enum.js';
import type {
  ArticleListQuery,
  ArticleRepository,
  CreateArticleData,
  UpdateArticleData,
} from '../../src/domain/repositories/article.repository.js';
import type {
  ConsultationListQuery,
  ConsultationRepository,
  CreateConsultationData,
  UpdateConsultationData,
} from '../../src/domain/repositories/consultation.repository.js';
import type {
  CreateMediaAssetData,
  MediaAssetRepository,
} from '../../src/domain/repositories/media-asset.repository.js';
import type {
  CreateRefreshTokenData,
  RefreshTokenRepository,
} from '../../src/domain/repositories/refresh-token.repository.js';
import type {
  CreateUserData,
  UpdateUserData,
  UserListResult,
  UserRepository,
} from '../../src/domain/repositories/user.repository.js';
import type { RichNode } from '../../src/domain/value-objects/rich-content.vo.js';
import type { AppSettings } from '../../src/application/ports/app-settings.port.js';
import type { AuditEntry, AuditLogPort } from '../../src/application/ports/audit-log.port.js';
import type { FileStoragePort } from '../../src/application/ports/file-storage.port.js';
import type { PasswordHasherPort } from '../../src/application/ports/password-hasher.port.js';
import type { TokenSignerPort } from '../../src/application/ports/token-signer.port.js';

/** Bản cài đặt trong bộ nhớ của các port và repository, để unit test không cần DB. */

export const testSettings: AppSettings = {
  webUrl: 'http://localhost:3000',
  consultationNotifyEmail: null,
  accessTokenMinutes: 15,
  refreshTokenDays: 7,
  refreshReuseGraceMs: 10_000,
  loginMaxFailed: 3,
  loginLockMinutes: 15,
};

export const makeUser = (props: Partial<UserProps> = {}): User =>
  new User({
    id: randomUUID(),
    email: 'user@example.com',
    fullName: 'Người Dùng',
    passwordHash: 'hash:Matkhau123',
    role: UserRole.USER,
    isActive: true,
    mustChangePassword: false,
    lockedUntil: null,
    lastLoginAt: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...props,
  });

export class InMemoryUserRepository implements UserRepository {
  readonly failedCounts = new Map<string, number>();
  constructor(readonly rows: User[] = []) {}

  async findById(id: string) {
    return this.rows.find((u) => u.id === id) ?? null;
  }
  async findByEmail(email: string) {
    return this.rows.find((u) => u.email === email) ?? null;
  }
  async findMany(): Promise<UserListResult> {
    return { data: this.rows, total: this.rows.length };
  }
  async create(data: CreateUserData) {
    if (await this.findByEmail(data.email)) return null;
    const user = makeUser(data);
    this.rows.push(user);
    return user;
  }
  async update(id: string, { failedLoginCount, ...data }: UpdateUserData) {
    const index = this.rows.findIndex((u) => u.id === id);
    if (failedLoginCount !== undefined) this.failedCounts.set(id, failedLoginCount);
    this.rows[index] = new User({
      ...this.rows[index],
      ...defined(data),
    } as UserProps);
    return this.rows[index];
  }
  async incrementFailedLogin(id: string) {
    const next = (this.failedCounts.get(id) ?? 0) + 1;
    this.failedCounts.set(id, next);
    return next;
  }
}

export interface TokenRow extends CreateRefreshTokenData {
  id: string;
  revokedAt: Date | null;
  revokedReason: RevokeReason | null;
}

export class InMemoryRefreshTokenRepository implements RefreshTokenRepository {
  rows: TokenRow[] = [];

  async create(data: CreateRefreshTokenData) {
    const row: TokenRow = {
      ...data,
      id: randomUUID(),
      revokedAt: null,
      revokedReason: null,
    };
    this.rows.push(row);
    return new RefreshToken(row);
  }
  async findByTokenHash(hash: string) {
    const row = this.rows.find((r) => r.tokenHash === hash);
    return row ? new RefreshToken(row) : null;
  }
  async revokeIfActive(id: string, reason: RevokeReason) {
    return this.revoke((r) => r.id === id, reason) === 1;
  }
  async revokeFamily(familyId: string, reason: RevokeReason) {
    this.revoke((r) => r.familyId === familyId, reason);
  }
  async revokeAllForUser(userId: string, reason: RevokeReason, except?: string) {
    this.revoke((r) => r.userId === userId && r.familyId !== except, reason);
  }
  async deleteExpired(before: Date) {
    const kept = this.rows.filter((r) => r.expiresAt >= before);
    const removed = this.rows.length - kept.length;
    this.rows = kept;
    return removed;
  }
  async transaction<T>(fn: (repo: RefreshTokenRepository) => Promise<T>): Promise<T> {
    const snapshot = this.rows.map((r) => ({ ...r }));
    try {
      return await fn(this);
    } catch (error) {
      this.rows = snapshot;
      throw error;
    }
  }

  get active() {
    return this.rows.filter((r) => !r.revokedAt);
  }
  private revoke(match: (r: TokenRow) => boolean, reason: RevokeReason): number {
    const hits = this.rows.filter((r) => match(r) && !r.revokedAt);
    for (const r of hits) Object.assign(r, { revokedAt: new Date(), revokedReason: reason });
    return hits.length;
  }
}

/** Bỏ các trường undefined, giống cách Prisma hiểu chúng là "không đổi". */
const defined = <T extends object>(data: T) =>
  Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));

export const makeConsultation = (props: Partial<ConsultationProps> = {}): Consultation =>
  new Consultation({
    id: randomUUID(),
    fullName: 'Khách Hàng',
    phone: '0901234567',
    email: null,
    service: null,
    message: null,
    status: ConsultationStatus.NEW,
    staffNote: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...props,
  });

export class InMemoryConsultationRepository implements ConsultationRepository {
  lastQuery?: ConsultationListQuery;
  constructor(readonly rows: Consultation[] = []) {}

  async findById(id: string) {
    return this.rows.find((c) => c.id === id) ?? null;
  }
  async findMany(query: ConsultationListQuery) {
    this.lastQuery = query;
    return { data: this.rows, total: this.rows.length };
  }
  async create(data: CreateConsultationData) {
    const row = makeConsultation(data);
    this.rows.push(row);
    return row;
  }
  async update(id: string, data: UpdateConsultationData) {
    const index = this.rows.findIndex((c) => c.id === id);
    this.rows[index] = new Consultation({
      ...this.rows[index],
      ...defined(data),
    } as ConsultationProps);
    return this.rows[index];
  }
  async delete(id: string) {
    this.rows.splice(
      this.rows.findIndex((c) => c.id === id),
      1,
    );
  }
}

/** Tài liệu của trình soạn thảo, mỗi chuỗi là một đoạn. */
export const makeDoc = (...paragraphs: string[]) => ({
  type: 'doc',
  content: paragraphs.map((text): RichNode => ({
    type: 'paragraph',
    ...(text && { content: [{ type: 'text', text }] }),
  })),
});

export const makeArticle = (props: Partial<ArticleProps> = {}): Article =>
  new Article({
    id: randomUUID(),
    slug: 'bai-mau',
    title: 'Bài mẫu',
    summary: 'Tóm tắt',
    category: ArticleCategory.TAX_NEWS,
    content: makeDoc('Nội dung'),
    coverImage: null,
    videoUrl: null,
    tags: [],
    isFeatured: false,
    authorName: null,
    authorTitle: null,
    status: ArticleStatus.DRAFT,
    publishedAt: null,
    wasPublished: false,
    translations: {},
    createdAt: new Date(),
    updatedAt: new Date(),
    ...props,
  });

export class InMemoryArticleRepository implements ArticleRepository {
  readonly views: string[] = [];
  constructor(readonly rows: Article[] = []) {}

  async findById(id: string) {
    return this.rows.find((a) => a.id === id) ?? null;
  }
  async findBySlug(slug: string) {
    return this.rows.find((a) => a.slug === slug) ?? null;
  }
  async findMany({ statuses, category, publishedUntil, translatedTo }: ArticleListQuery) {
    const data = this.rows.filter(
      (a) =>
        statuses.includes(a.status) &&
        (!category || a.category === category) &&
        (!translatedTo || a.translatedLangs.includes(translatedTo)) &&
        (!publishedUntil || (a.publishedAt !== null && a.publishedAt <= publishedUntil)),
    );
    return { data, total: data.length };
  }
  async countByStatus() {
    const countOf = (status: ArticleStatus) => this.rows.filter((a) => a.status === status).length;
    return {
      DRAFT: countOf(ArticleStatus.DRAFT),
      PUBLISHED: countOf(ArticleStatus.PUBLISHED),
      ARCHIVED: countOf(ArticleStatus.ARCHIVED),
    };
  }
  async isMediaUsed(fileName: string) {
    return this.rows.some((a) =>
      JSON.stringify([a.coverImage, a.content, a.translations]).includes(fileName),
    );
  }
  async addView(id: string) {
    this.views.push(id);
  }
  async countViewsSince() {
    return this.views.length;
  }
  async create(data: CreateArticleData) {
    if (await this.findBySlug(data.slug)) return null;
    const row = makeArticle(data);
    this.rows.push(row);
    return row;
  }
  async update(id: string, data: UpdateArticleData) {
    if (this.rows.some((a) => a.slug === data.slug && a.id !== id)) return null;
    const index = this.rows.findIndex((a) => a.id === id);
    this.rows[index] = new Article({
      ...this.rows[index],
      ...defined(data),
    } as ArticleProps);
    return this.rows[index];
  }
  async delete(id: string) {
    this.rows.splice(
      this.rows.findIndex((a) => a.id === id),
      1,
    );
  }
}

export class InMemoryMediaAssetRepository implements MediaAssetRepository {
  readonly rows: MediaAsset[] = [];

  async findById(id: string) {
    return this.rows.find((m) => m.id === id) ?? null;
  }
  async findMany() {
    return { data: this.rows, total: this.rows.length };
  }
  async count() {
    return this.rows.length;
  }
  async create(data: CreateMediaAssetData) {
    const row = new MediaAsset({
      ...data,
      id: randomUUID(),
      createdAt: new Date(),
    });
    this.rows.push(row);
    return row;
  }
  async delete(id: string) {
    this.rows.splice(
      this.rows.findIndex((m) => m.id === id),
      1,
    );
  }
}

export class InMemoryFileStorage implements FileStoragePort {
  readonly files = new Map<string, Uint8Array>();
  async save(key: string, content: Uint8Array) {
    this.files.set(key, content);
  }
  async read(key: string) {
    return this.files.get(key) ?? null;
  }
  async delete(key: string) {
    this.files.delete(key);
  }
}

export const fakeHasher: PasswordHasherPort = {
  hash: async (plain) => `hash:${plain}`,
  compare: async (plain, hash) => hash === `hash:${plain}`,
};

export const fakeSigner: TokenSignerPort = {
  sign: (claims) => JSON.stringify(claims),
  verify: (token) => JSON.parse(token),
};

export class RecordingAuditLog implements AuditLogPort {
  readonly entries: AuditEntry[] = [];
  async record(entry: AuditEntry) {
    this.entries.push(entry);
  }
  get actions() {
    return this.entries.map((e) => e.action);
  }
}
