/*
  Warnings:

  - You are about to drop the column `createdAt` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `provinceId` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Province` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id]` on the table `City` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[value]` on the table `City` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Province` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[value]` on the table `Province` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `label` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `value` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `label` to the `Province` table without a default value. This is not possible if the table is not empty.
  - Added the required column `value` to the `Province` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "City" DROP CONSTRAINT "City_provinceId_fkey";

-- DropIndex
DROP INDEX "City_provinceId_idx";

-- DropIndex
DROP INDEX "Province_name_key";

-- AlterTable
ALTER TABLE "City" DROP COLUMN "createdAt",
DROP COLUMN "name",
DROP COLUMN "provinceId",
DROP COLUMN "updatedAt",
ADD COLUMN     "label" TEXT NOT NULL,
ADD COLUMN     "province_id" INTEGER,
ADD COLUMN     "province_value" TEXT,
ADD COLUMN     "value" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Province" DROP COLUMN "name",
ADD COLUMN     "label" TEXT NOT NULL,
ADD COLUMN     "value" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "City_id_key" ON "City"("id");

-- CreateIndex
CREATE UNIQUE INDEX "City_value_key" ON "City"("value");

-- CreateIndex
CREATE UNIQUE INDEX "Province_id_key" ON "Province"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Province_value_key" ON "Province"("value");

-- AddForeignKey
ALTER TABLE "City" ADD CONSTRAINT "City_province_id_fkey" FOREIGN KEY ("province_id") REFERENCES "Province"("id") ON DELETE SET NULL ON UPDATE CASCADE;
