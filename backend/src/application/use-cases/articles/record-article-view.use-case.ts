import { Inject, Injectable } from '@nestjs/common';
import {
  ARTICLE_REPOSITORY,
  type ArticleRepository,
} from '../../../domain/repositories/article.repository.js';

/** Đếm một lượt mở bài trên website. Chỉ cộng số theo ngày, không lưu gì về người đọc; bài không có thì bỏ qua. */
@Injectable()
export class RecordArticleViewUseCase {
  constructor(@Inject(ARTICLE_REPOSITORY) private readonly articles: ArticleRepository) {}

  async execute(input: { slug: string }): Promise<void> {
    const now = new Date();
    const article = await this.articles.findBySlug(input.slug);
    if (article?.isVisibleAt(now)) await this.articles.addView(article.id, now);
  }
}
