/*
  Warnings:

  - You are about to drop the column `createdAt` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `addressDetail` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `addressName` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `addressOwner` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `cityName` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `customerEmail` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `customerFirstName` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `customerLastName` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `customerPhone` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `deliveryNotes` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `latitude` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `longitude` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `neighborhood` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `paidAt` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `postalCode` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `provinceName` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `rejectionReason` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `shipmentPrice` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `subtotal` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `taxAmount` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `userAddressId` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `zarinpalAuthority` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `zarinpalRefId` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Province` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Province` table. All the data in the column will be lost.
  - You are about to drop the column `buyerId` on the `UserAddress` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_cityId_fkey";

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_provinceId_fkey";

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_userAddressId_fkey";

-- DropIndex
DROP INDEX "Order_followUpCode_idx";

-- DropIndex
DROP INDEX "Order_id_userId_idx";

-- DropIndex
DROP INDEX "Order_orderStatus_idx";

-- AlterTable
ALTER TABLE "City" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "addressDetail",
DROP COLUMN "addressName",
DROP COLUMN "addressOwner",
DROP COLUMN "cityName",
DROP COLUMN "customerEmail",
DROP COLUMN "customerFirstName",
DROP COLUMN "customerLastName",
DROP COLUMN "customerPhone",
DROP COLUMN "deliveryNotes",
DROP COLUMN "latitude",
DROP COLUMN "longitude",
DROP COLUMN "neighborhood",
DROP COLUMN "paidAt",
DROP COLUMN "postalCode",
DROP COLUMN "provinceName",
DROP COLUMN "rejectionReason",
DROP COLUMN "shipmentPrice",
DROP COLUMN "subtotal",
DROP COLUMN "taxAmount",
DROP COLUMN "userAddressId",
DROP COLUMN "zarinpalAuthority",
DROP COLUMN "zarinpalRefId",
ADD COLUMN     "addressId" TEXT,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "shipPrice" INTEGER,
ALTER COLUMN "followUpCode" DROP NOT NULL,
ALTER COLUMN "grandTotal" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "cityId" DROP NOT NULL,
ALTER COLUMN "provinceId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Province" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "UserAddress" DROP COLUMN "buyerId";

-- CreateIndex
CREATE INDEX "Order_id_followUpCode_userId_idx" ON "Order"("id", "followUpCode", "userId");

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "UserAddress"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_provinceId_fkey" FOREIGN KEY ("provinceId") REFERENCES "Province"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE SET NULL ON UPDATE CASCADE;
