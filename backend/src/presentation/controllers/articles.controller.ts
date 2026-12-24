import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CreateArticleRequestDto } from '../../application/dtos/articles/create-article.dto.js';
import { ListArticlesQueryDto } from '../../application/dtos/articles/list-articles-query.dto.js';
import { TranslateArticleRequestDto } from '../../application/dtos/articles/translate-article.dto.js';
import { UpdateArticleRequestDto } from '../../application/dtos/articles/update-article.dto.js';
import { CreateArticleUseCase } from '../../application/use-cases/articles/create-article.use-case.js';
import { DeleteArticleUseCase } from '../../application/use-cases/articles/delete-article.use-case.js';
import { DuplicateArticleUseCase } from '../../application/use-cases/articles/duplicate-article.use-case.js';
import { GetArticleOverviewUseCase } from '../../application/use-cases/articles/get-article-overview.use-case.js';
import { GetArticleUseCase } from '../../application/use-cases/articles/get-article.use-case.js';
import { ListArticlesUseCase } from '../../application/use-cases/articles/list-articles.use-case.js';
import { SetArticleArchivedUseCase } from '../../application/use-cases/articles/set-article-archived.use-case.js';
import { SetArticlePublishedUseCase } from '../../application/use-cases/articles/set-article-published.use-case.js';
import { TranslateArticleUseCase } from '../../application/use-cases/articles/translate-article.use-case.js';
import { UpdateArticleUseCase } from '../../application/use-cases/articles/update-article.use-case.js';
import { UserRole } from '../../domain/enums/user-role.enum.js';
import { CurrentUser, type CurrentUserClaims } from '../decorators/current-user.decorator.js';
import { MsgCode } from '../decorators/msg-code.decorator.js';
import { Roles } from '../decorators/roles.decorator.js';

/** Quản lý bài viết, thấy cả bản nháp. Tách khỏi `/articles` để phần công khai không lẫn dữ liệu nháp. */
@Controller('admin/articles')
@Roles(UserRole.ADMIN)
export class ArticlesController {
  constructor(
    private readonly listArticles: ListArticlesUseCase,
    private readonly getArticleOverview: GetArticleOverviewUseCase,
    private readonly getArticle: GetArticleUseCase,
    private readonly createArticle: CreateArticleUseCase,
    private readonly updateArticle: UpdateArticleUseCase,
    private readonly duplicateArticle: DuplicateArticleUseCase,
    private readonly setArticlePublished: SetArticlePublishedUseCase,
    private readonly setArticleArchived: SetArticleArchivedUseCase,
    private readonly deleteArticle: DeleteArticleUseCase,
    private readonly translateArticle: TranslateArticleUseCase,
  ) {}

  @Get()
  findMany(@Query() query: ListArticlesQueryDto) {
    return this.listArticles.execute(query);
  }

  @Get('overview')
  overview() {
    return this.getArticleOverview.execute();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.getArticle.execute({ id });
  }

  @Post()
  @MsgCode('ARTICLE_CREATED')
  create(@Body() dto: CreateArticleRequestDto, @CurrentUser() user: CurrentUserClaims) {
    return this.createArticle.execute({ ...dto, actorId: user.sub });
  }

  /** Dịch bản đang soạn và trả về cho trình soạn, không lưu gì. */
  @Post('translate')
  @HttpCode(200)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  translate(@Body() dto: TranslateArticleRequestDto) {
    return this.translateArticle.execute(dto);
  }

  @Put(':id')
  @MsgCode('ARTICLE_UPDATED')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateArticleRequestDto,
    @CurrentUser() user: CurrentUserClaims,
  ) {
    return this.updateArticle.execute({ ...dto, id, actorId: user.sub });
  }

  @Post(':id/duplicate')
  @MsgCode('ARTICLE_DUPLICATED')
  duplicate(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.duplicateArticle.execute({ id, actorId: user.sub });
  }

  @Post(':id/publish')
  @HttpCode(200)
  @MsgCode('ARTICLE_PUBLISHED')
  publish(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.setArticlePublished.execute({
      id,
      isPublished: true,
      actorId: user.sub,
    });
  }

  @Post(':id/unpublish')
  @HttpCode(200)
  @MsgCode('ARTICLE_UNPUBLISHED')
  unpublish(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.setArticlePublished.execute({
      id,
      isPublished: false,
      actorId: user.sub,
    });
  }

  @Post(':id/archive')
  @HttpCode(200)
  @MsgCode('ARTICLE_ARCHIVED')
  archive(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.setArticleArchived.execute({
      id,
      isArchived: true,
      actorId: user.sub,
    });
  }

  @Post(':id/restore')
  @HttpCode(200)
  @MsgCode('ARTICLE_RESTORED')
  restore(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.setArticleArchived.execute({
      id,
      isArchived: false,
      actorId: user.sub,
    });
  }

  @Delete(':id')
  @MsgCode('ARTICLE_DELETED')
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: CurrentUserClaims) {
    return this.deleteArticle.execute({ id, actorId: user.sub });
  }
}
