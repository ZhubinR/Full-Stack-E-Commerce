/*
  Warnings:

  - Added the required column `productName` to the `UserCart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `thumbnail` to the `UserCart` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "UserCart" ADD COLUMN     "productName" TEXT NOT NULL,
ADD COLUMN     "thumbnail" TEXT NOT NULL;
