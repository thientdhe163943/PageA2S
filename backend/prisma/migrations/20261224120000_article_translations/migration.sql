-- Bản dịch của bài viết. Tiếng Việt vẫn nằm ở bảng articles.
CREATE TYPE "TranslationLang" AS ENUM ('en', 'ja');

CREATE TABLE "article_translations" (
    "article_id" UUID NOT NULL,
    "lang" "TranslationLang" NOT NULL,
    "title" VARCHAR(300) NOT NULL,
    "summary" VARCHAR(600) NOT NULL,
    "content" JSONB NOT NULL,
    "cover_image" VARCHAR(60),

    CONSTRAINT "article_translations_pkey" PRIMARY KEY ("article_id","lang")
);

ALTER TABLE "article_translations" ADD CONSTRAINT "article_translations_article_id_fkey"
    FOREIGN KEY ("article_id") REFERENCES "articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
