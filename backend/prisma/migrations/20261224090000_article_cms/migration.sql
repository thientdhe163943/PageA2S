-- AlterEnum
ALTER TYPE "ArticleStatus" ADD VALUE 'ARCHIVED';

-- AlterTable
ALTER TABLE "articles" ADD COLUMN     "is_featured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "video_url" VARCHAR(200),
ADD COLUMN     "was_published" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "content_doc" JSONB NOT NULL DEFAULT '{"type":"doc","content":[]}';

-- Bài đang đăng hoặc từng đăng thì đường dẫn vẫn khóa như trước
UPDATE "articles" SET "was_published" = true WHERE "published_at" IS NOT NULL;

-- Chuyển nội dung Markdown cũ sang tài liệu JSON để không mất chữ nào: mỗi khối cách nhau một dòng trống
-- thành một đoạn, dòng bắt đầu bằng ## thành tiêu đề. Bảng và danh sách giữ nguyên chữ, cần trình bày lại.
UPDATE "articles" SET "content_doc" = jsonb_build_object('type', 'doc', 'content', (
  SELECT jsonb_agg(
    CASE WHEN block ~ '^#{2,4} ' THEN jsonb_build_object(
      'type', 'heading',
      'attrs', jsonb_build_object('level', length(substring(block from '^#+'))),
      'content', jsonb_build_array(jsonb_build_object('type', 'text', 'text', regexp_replace(block, '^#+ +', '')))
    ) ELSE jsonb_build_object(
      'type', 'paragraph',
      'content', jsonb_build_array(jsonb_build_object('type', 'text', 'text', block))
    ) END ORDER BY ord)
  FROM (
    SELECT btrim(part, E' \t\r\n') AS block, ord
    FROM regexp_split_to_table("articles"."content", E'\r?\n[ \t]*\r?\n') WITH ORDINALITY AS t(part, ord)
  ) AS blocks
  WHERE block <> ''
))
WHERE btrim("content", E' \t\r\n') <> '';

ALTER TABLE "articles" DROP COLUMN "content";
ALTER TABLE "articles" RENAME COLUMN "content_doc" TO "content";

-- CreateTable
CREATE TABLE "article_views" (
    "article_id" UUID NOT NULL,
    "day" DATE NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "article_views_pkey" PRIMARY KEY ("article_id","day")
);

-- CreateTable
CREATE TABLE "media_assets" (
    "id" UUID NOT NULL,
    "file_name" VARCHAR(60) NOT NULL,
    "original_name" VARCHAR(255) NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "size" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "media_assets_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "article_views_day_idx" ON "article_views"("day");

-- CreateIndex
CREATE UNIQUE INDEX "media_assets_file_name_key" ON "media_assets"("file_name");

-- CreateIndex
CREATE INDEX "media_assets_created_at_idx" ON "media_assets"("created_at");

-- AddForeignKey
ALTER TABLE "article_views" ADD CONSTRAINT "article_views_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

