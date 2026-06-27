/*
  Warnings:

  - The `zarinpal_response_fee` column on the `Order` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Order" DROP COLUMN "zarinpal_response_fee",
ADD COLUMN     "zarinpal_response_fee" INTEGER;
