/*
  Warnings:

  - You are about to drop the column `addressId` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `Order` table. All the data in the column will be lost.
  - You are about to drop the column `shipPrice` on the `Order` table. All the data in the column will be lost.
  - You are about to alter the column `grandTotal` on the `Order` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Integer`.
  - You are about to drop the column `addressDetail` on the `UserAddress` table. All the data in the column will be lost.
  - You are about to drop the column `cityId` on the `UserAddress` table. All the data in the column will be lost.
  - You are about to drop the column `provinceId` on the `UserAddress` table. All the data in the column will be lost.
  - You are about to drop the column `reciverName` on the `UserAddress` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressDetail` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressOwner` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cityId` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cityName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerFirstName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerLastName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerPhone` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `neighborhood` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postalCode` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provinceId` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provinceName` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subtotal` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userAddressId` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Made the column `followUpCode` on table `Order` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `addresDetail` to the `UserAddress` table without a default value. This is not possible if the table is not empty.
  - Added the required column `citiesId` to the `UserAddress` table without a default value. This is not possible if the table is not empty.
  - Added the required column `neighberhood` to the `UserAddress` table without a default value. This is not possible if the table is not empty.
  - Added the required column `owner` to the `UserAddress` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provincesId` to the `UserAddress` table without a default value. This is not possible if the table is not empty.
  - Made the column `addressName` on table `UserAddress` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_addressId_fkey";

-- DropForeignKey
ALTER TABLE "UserAddress" DROP CONSTRAINT "UserAddress_cityId_fkey";

-- DropForeignKey
ALTER TABLE "UserAddress" DROP CONSTRAINT "UserAddress_provinceId_fkey";

-- DropIndex
DROP INDEX "Order_id_followUpCode_userId_idx";

-- DropIndex
DROP INDEX "UserAddress_id_provinceId_cityId_userId_idx";

-- AlterTable
ALTER TABLE "City" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "addressId",
DROP COLUMN "notes",
DROP COLUMN "shipPrice",
ADD COLUMN     "addressDetail" TEXT NOT NULL,
ADD COLUMN     "addressName" TEXT NOT NULL,
ADD COLUMN     "addressOwner" TEXT NOT NULL,
ADD COLUMN     "cityId" INTEGER NOT NULL,
ADD COLUMN     "cityName" TEXT NOT NULL,
ADD COLUMN     "customerEmail" TEXT,
ADD COLUMN     "customerFirstName" TEXT NOT NULL,
ADD COLUMN     "customerLastName" TEXT NOT NULL,
ADD COLUMN     "customerPhone" TEXT NOT NULL,
ADD COLUMN     "deliveryNotes" TEXT,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "neighborhood" TEXT NOT NULL,
ADD COLUMN     "paidAt" TIMESTAMP(3),
ADD COLUMN     "postalCode" TEXT NOT NULL,
ADD COLUMN     "provinceId" INTEGER NOT NULL,
ADD COLUMN     "provinceName" TEXT NOT NULL,
ADD COLUMN     "rejectionReason" TEXT,
ADD COLUMN     "shipmentPrice" INTEGER,
ADD COLUMN     "subtotal" INTEGER NOT NULL,
ADD COLUMN     "taxAmount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "userAddressId" TEXT NOT NULL,
ADD COLUMN     "zarinpalAuthority" TEXT,
ADD COLUMN     "zarinpalRefId" TEXT,
ALTER COLUMN "followUpCode" SET NOT NULL,
ALTER COLUMN "grandTotal" SET DATA TYPE INTEGER;

-- AlterTable
ALTER TABLE "UserAddress" DROP COLUMN "addressDetail",
DROP COLUMN "cityId",
DROP COLUMN "provinceId",
DROP COLUMN "reciverName",
ADD COLUMN     "addresDetail" TEXT NOT NULL,
ADD COLUMN     "buyerId" TEXT,
ADD COLUMN     "citiesId" INTEGER NOT NULL,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "neighberhood" TEXT NOT NULL,
ADD COLUMN     "owner" TEXT NOT NULL,
ADD COLUMN     "provincesId" INTEGER NOT NULL,
ADD COLUMN     "unitNumber" TEXT,
ALTER COLUMN "addressName" SET NOT NULL,
ALTER COLUMN "userId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Order_id_userId_idx" ON "Order"("id", "userId");

-- CreateIndex
CREATE INDEX "Order_followUpCode_idx" ON "Order"("followUpCode");

-- CreateIndex
CREATE INDEX "Order_orderStatus_idx" ON "Order"("orderStatus");

-- CreateIndex
CREATE INDEX "UserAddress_id_userId_provincesId_citiesId_idx" ON "UserAddress"("id", "userId", "provincesId", "citiesId");

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_provinceId_fkey" FOREIGN KEY ("provinceId") REFERENCES "Province"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_userAddressId_fkey" FOREIGN KEY ("userAddressId") REFERENCES "UserAddress"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAddress" ADD CONSTRAINT "UserAddress_citiesId_fkey" FOREIGN KEY ("citiesId") REFERENCES "City"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAddress" ADD CONSTRAINT "UserAddress_provincesId_fkey" FOREIGN KEY ("provincesId") REFERENCES "Province"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
