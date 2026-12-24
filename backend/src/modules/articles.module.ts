import { Module } from '@nestjs/common';
import { CreateArticleUseCase } from '../application/use-cases/articles/create-article.use-case.js';
import { DeleteArticleUseCase } from '../application/use-cases/articles/delete-article.use-case.js';
import { DuplicateArticleUseCase } from '../application/use-cases/articles/duplicate-article.use-case.js';
import { GetArticleOverviewUseCase } from '../application/use-cases/articles/get-article-overview.use-case.js';
import { GetArticleUseCase } from '../application/use-cases/articles/get-article.use-case.js';
import { GetPublishedArticleUseCase } from '../application/use-cases/articles/get-published-article.use-case.js';
import { ListArticlesUseCase } from '../application/use-cases/articles/list-articles.use-case.js';
import { ListPublishedArticlesUseCase } from '../application/use-cases/articles/list-published-articles.use-case.js';
import { RecordArticleViewUseCase } from '../application/use-cases/articles/record-article-view.use-case.js';
import { SetArticleArchivedUseCase } from '../application/use-cases/articles/set-article-archived.use-case.js';
import { SetArticlePublishedUseCase } from '../application/use-cases/articles/set-article-published.use-case.js';
import { TranslateArticleUseCase } from '../application/use-cases/articles/translate-article.use-case.js';
import { UpdateArticleUseCase } from '../application/use-cases/articles/update-article.use-case.js';
import { ArticlesController } from '../presentation/controllers/articles.controller.js';
import { PublicArticlesController } from '../presentation/controllers/public-articles.controller.js';

@Module({
  controllers: [PublicArticlesController, ArticlesController],
  providers: [
    ListPublishedArticlesUseCase,
    GetPublishedArticleUseCase,
    RecordArticleViewUseCase,
    GetArticleOverviewUseCase,
    ListArticlesUseCase,
    GetArticleUseCase,
    CreateArticleUseCase,
    UpdateArticleUseCase,
    DuplicateArticleUseCase,
    SetArticlePublishedUseCase,
    SetArticleArchivedUseCase,
    DeleteArticleUseCase,
    TranslateArticleUseCase,
  ],
})
export class ArticlesModule {}
