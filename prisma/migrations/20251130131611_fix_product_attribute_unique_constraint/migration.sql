/*
  Warnings:

  - A unique constraint covering the columns `[productId,name,value]` on the table `ProductAttribute` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "ProductAttribute_productId_name_key";

-- CreateIndex
CREATE UNIQUE INDEX "ProductAttribute_productId_name_value_key" ON "ProductAttribute"("productId", "name", "value");
