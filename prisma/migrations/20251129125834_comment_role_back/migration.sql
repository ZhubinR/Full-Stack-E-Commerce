/*
  Warnings:

  - You are about to drop the column `entitiyType` on the `Comment` table. All the data in the column will be lost.
  - You are about to drop the column `entityId` on the `Comment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Comment" DROP COLUMN "entitiyType",
DROP COLUMN "entityId",
ADD COLUMN     "articlesId" TEXT,
ADD COLUMN     "categoryId" TEXT,
ADD COLUMN     "productId" TEXT;

-- DropEnum
DROP TYPE "CommentEntityType";

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_articlesId_fkey" FOREIGN KEY ("articlesId") REFERENCES "Articles"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Comment" ADD CONSTRAINT "Comment_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;
