-- CreateEnum
CREATE TYPE "ConsultationStatus" AS ENUM ('NEW', 'CONTACTED', 'CLOSED');

-- CreateEnum
CREATE TYPE "AccountingService" AS ENUM ('FULL_ACCOUNTING', 'TAX_ACCOUNTING', 'FINANCIAL_REPORTING', 'TAX_FINALIZATION', 'COMPANY_FORMATION', 'FINANCIAL_ADVISORY', 'BOOKKEEPING_REVIEW', 'TAX_LEGAL_ADVISORY');

-- CreateEnum
CREATE TYPE "ArticleStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "ArticleCategory" AS ENUM ('TAX_NEWS', 'ACCOUNTING_KNOWLEDGE', 'FINANCIAL_REPORTS', 'BUSINESS_POLICY', 'EXPERT_ANALYSIS');

-- CreateTable
CREATE TABLE "consultations" (
    "id" UUID NOT NULL,
    "full_name" VARCHAR(150) NOT NULL,
    "phone" VARCHAR(15) NOT NULL,
    "email" VARCHAR(254),
    "service" "AccountingService",
    "message" VARCHAR(2000),
    "status" "ConsultationStatus" NOT NULL DEFAULT 'NEW',
    "staff_note" VARCHAR(2000),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "consultations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "articles" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(120) NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "summary" VARCHAR(400) NOT NULL,
    "category" "ArticleCategory" NOT NULL,
    "content" TEXT NOT NULL DEFAULT '',
    "cover_image" VARCHAR(60),
    "author_name" VARCHAR(150),
    "author_title" VARCHAR(150),
    "status" "ArticleStatus" NOT NULL DEFAULT 'DRAFT',
    "published_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "consultations_status_created_at_idx" ON "consultations"("status", "created_at");

-- CreateIndex
CREATE INDEX "consultations_created_at_idx" ON "consultations"("created_at");

-- CreateIndex
CREATE UNIQUE INDEX "articles_slug_key" ON "articles"("slug");

-- CreateIndex
CREATE INDEX "articles_status_published_at_idx" ON "articles"("status", "published_at");

-- CreateIndex
CREATE INDEX "articles_updated_at_idx" ON "articles"("updated_at");
