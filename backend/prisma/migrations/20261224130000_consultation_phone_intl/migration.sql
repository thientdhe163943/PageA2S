-- Số điện thoại quốc tế dài nhất theo E.164: dấu cộng và 15 chữ số.
ALTER TABLE "consultations" ALTER COLUMN "phone" SET DATA TYPE VARCHAR(16);
