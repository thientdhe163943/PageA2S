import { Injectable } from '@nestjs/common';
import { Article, type ArticleTranslations } from '../../../domain/entities/article.entity.js';
import type { ArticleCategory } from '../../../domain/enums/article-category.enum.js';
import { ArticleStatus } from '../../../domain/enums/article-status.enum.js';
import type {
  ArticleListQuery,
  ArticleListResult,
  ArticleRepository,
  CreateArticleData,
  UpdateArticleData,
} from '../../../domain/repositories/article.repository.js';
import type { RichNode } from '../../../domain/value-objects/rich-content.vo.js';
import { Prisma } from '../prisma/generated/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

const WITH_TRANSLATIONS = { translations: true } satisfies Prisma.ArticleInclude;
type ArticleRecord = Prisma.ArticleGetPayload<{ include: typeof WITH_TRANSLATIONS }>;

const toEntity = ({ translations, ...r }: ArticleRecord): Article =>
  new Article({
    ...r,
    translations: Object.fromEntries(
      translations.map(({ lang, title, summary, content, coverImage }) => [
        lang,
        { title, summary, content: content as unknown as RichNode, coverImage },
      ]),
    ),
    category: r.category as ArticleCategory,
    status: r.status as ArticleStatus,
    content: r.content as unknown as RichNode,
  });

const toJson = (content: RichNode) => content as unknown as Prisma.InputJsonObject;

const toTranslationRows = (translations: ArticleTranslations) =>
  Object.entries(translations).map(([lang, { content, ...rest }]) => ({
    lang: lang as keyof ArticleTranslations,
    ...rest,
    content: toJson(content),
  }));

/** P2002: vi phạm unique. Bảng articles chỉ có slug là unique ngoài khóa chính. */
async function nullOnDuplicateSlug(write: Promise<ArticleRecord>): Promise<Article | null> {
  try {
    return toEntity(await write);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') return null;
    throw error;
  }
}

/** Cột `day` chỉ lưu ngày; ghi và đếm cùng dùng ngày theo giờ UTC. */
const startOfDay = (at: Date) => new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth(), at.getUTCDate()));

@Injectable()
export class PrismaArticleRepository implements ArticleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<Article | null> {
    const record = await this.prisma.article.findUnique({ where: { id }, include: WITH_TRANSLATIONS });
    return record && toEntity(record);
  }

  async findBySlug(slug: string): Promise<Article | null> {
    const record = await this.prisma.article.findUnique({ where: { slug }, include: WITH_TRANSLATIONS });
    return record && toEntity(record);
  }

  async findMany(q: ArticleListQuery): Promise<ArticleListResult> {
    const contains = q.search && {
      contains: q.search,
      mode: 'insensitive' as const,
    };
    const where: Prisma.ArticleWhereInput = {
      category: q.category,
      status: { in: q.statuses },
      ...(q.publishedUntil && { publishedAt: { lte: q.publishedUntil } }),
      ...(contains && {
        OR: [
          { title: contains },
          { summary: contains },
          { tags: { has: q.search } },
          { translations: { some: { title: contains } } },
        ],
      }),
      ...(q.translatedTo && { translations: { some: { lang: q.translatedTo, title: { not: '' } } } }),
    };
    const sort: Prisma.ArticleOrderByWithRelationInput =
      q.sortBy === 'publishedAt'
        ? { publishedAt: { sort: q.sortOrder, nulls: 'last' } }
        : { [q.sortBy]: q.sortOrder };
    const [records, total] = await this.prisma.$transaction([
      this.prisma.article.findMany({
        where,
        include: WITH_TRANSLATIONS,
        skip: q.skip,
        take: q.take,
        orderBy: [...(q.featuredFirst ? [{ isFeatured: 'desc' as const }] : []), sort, { id: 'asc' }],
      }),
      this.prisma.article.count({ where }),
    ]);
    return { data: records.map(toEntity), total };
  }

  async countByStatus(): Promise<Record<ArticleStatus, number>> {
    const groups = await this.prisma.article.groupBy({
      by: ['status'],
      _count: { _all: true },
    });
    const countOf = (status: ArticleStatus) => groups.find((g) => g.status === status)?._count._all ?? 0;
    return {
      DRAFT: countOf(ArticleStatus.DRAFT),
      PUBLISHED: countOf(ArticleStatus.PUBLISHED),
      ARCHIVED: countOf(ArticleStatus.ARCHIVED),
    };
  }

  async isMediaUsed(fileName: string): Promise<boolean> {
    // Tên file là uuid nên tìm chuỗi trong JSON không thể trùng với chữ khác.
    const rows = await this.prisma.$queryRaw<unknown[]>`
      SELECT 1 FROM "articles"
      WHERE "cover_image" = ${fileName} OR position(${fileName} IN "content"::text) > 0
      UNION ALL
      SELECT 1 FROM "article_translations"
      WHERE "cover_image" = ${fileName} OR position(${fileName} IN "content"::text) > 0
      LIMIT 1`;
    return rows.length > 0;
  }

  create({ content, translations, ...data }: CreateArticleData): Promise<Article | null> {
    return nullOnDuplicateSlug(
      this.prisma.article.create({
        data: {
          ...data,
          content: toJson(content),
          translations: { create: toTranslationRows(translations) },
        },
        include: WITH_TRANSLATIONS,
      }),
    );
  }

  update(id: string, { content, translations, ...data }: UpdateArticleData): Promise<Article | null> {
    return nullOnDuplicateSlug(
      this.prisma.article.update({
        where: { id },
        data: {
          ...data,
          ...(content && { content: toJson(content) }),
          ...(translations && {
            translations: { deleteMany: {}, create: toTranslationRows(translations) },
          }),
        },
        include: WITH_TRANSLATIONS,
      }),
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.article.delete({ where: { id } });
  }

  async addView(id: string, at: Date): Promise<void> {
    const day = startOfDay(at);
    await this.prisma.articleView.upsert({
      where: { articleId_day: { articleId: id, day } },
      create: { articleId: id, day, count: 1 },
      update: { count: { increment: 1 } },
    });
  }

  async countViewsSince(since: Date): Promise<number> {
    const { _sum } = await this.prisma.articleView.aggregate({
      where: { day: { gte: startOfDay(since) } },
      _sum: { count: true },
    });
    return _sum.count ?? 0;
  }
}
