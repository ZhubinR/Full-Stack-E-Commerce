/*
  Warnings:

  - You are about to drop the column `isDefault` on the `UserAddress` table. All the data in the column will be lost.
  - You are about to drop the column `neighborhood` on the `UserAddress` table. All the data in the column will be lost.
  - You are about to drop the column `owner` on the `UserAddress` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "UserAddress" DROP COLUMN "isDefault",
DROP COLUMN "neighborhood",
DROP COLUMN "owner",
ADD COLUMN     "reciverName" TEXT,
ALTER COLUMN "addressName" DROP NOT NULL;
