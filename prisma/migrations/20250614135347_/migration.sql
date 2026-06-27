/*
  Warnings:

  - You are about to drop the column `shipmentPrice` on the `Order` table. All the data in the column will be lost.
  - Added the required column `price` to the `UserCart` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Order" DROP COLUMN "shipmentPrice",
ADD COLUMN     "shipPrice" INTEGER;

-- AlterTable
ALTER TABLE "UserCart" ADD COLUMN     "oldPrice" INTEGER,
ADD COLUMN     "price" INTEGER NOT NULL,
ADD COLUMN     "shipPrice" INTEGER;
