-- AlterTable
ALTER TABLE "Products" ADD COLUMN     "height" INTEGER,
ADD COLUMN     "isFragile" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "length" INTEGER,
ADD COLUMN     "weight" INTEGER DEFAULT 0,
ADD COLUMN     "width" INTEGER;
