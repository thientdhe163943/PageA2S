import { Controller, Get, HttpCode, Param, Post, Query } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import {
  ArticleLangQueryDto,
  ListPublishedArticlesQueryDto,
} from '../../application/dtos/articles/list-articles-query.dto.js';
import { GetPublishedArticleUseCase } from '../../application/use-cases/articles/get-published-article.use-case.js';
import { ListPublishedArticlesUseCase } from '../../application/use-cases/articles/list-published-articles.use-case.js';
import { RecordArticleViewUseCase } from '../../application/use-cases/articles/record-article-view.use-case.js';
import { Public } from '../decorators/public.decorator.js';

/** Phần đọc tin tức của website, không cần đăng nhập. Chỉ trả bài đã đăng. */
@Controller('articles')
@Public()
export class PublicArticlesController {
  constructor(
    private readonly listPublishedArticles: ListPublishedArticlesUseCase,
    private readonly getPublishedArticle: GetPublishedArticleUseCase,
    private readonly recordArticleView: RecordArticleViewUseCase,
  ) {}

  @Get()
  findMany(@Query() query: ListPublishedArticlesQueryDto) {
    return this.listPublishedArticles.execute(query);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query() { lang }: ArticleLangQueryDto) {
    return this.getPublishedArticle.execute({ slug, lang });
  }

  @Post(':slug/view')
  @HttpCode(200)
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  recordView(@Param('slug') slug: string) {
    return this.recordArticleView.execute({ slug });
  }
}
