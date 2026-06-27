/*
  Warnings:

  - You are about to drop the column `userId` on the `Articles` table. All the data in the column will be lost.
  - You are about to drop the column `firstName` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `Users` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Articles" DROP CONSTRAINT "Articles_userId_fkey";

-- AlterTable
ALTER TABLE "Articles" DROP COLUMN "userId";

-- AlterTable
ALTER TABLE "Users" DROP COLUMN "firstName",
DROP COLUMN "lastName";
