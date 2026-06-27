/*
  Warnings:

  - You are about to drop the column `key` on the `ProductAttribute` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[productId,name]` on the table `ProductAttribute` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `name` to the `ProductAttribute` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "ProductAttribute_productId_key_key";

-- AlterTable
ALTER TABLE "ProductAttribute" DROP COLUMN "key",
ADD COLUMN     "name" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "ProductAttribute_productId_name_key" ON "ProductAttribute"("productId", "name");
