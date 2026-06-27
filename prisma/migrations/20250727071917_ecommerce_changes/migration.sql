/*
  Warnings:

  - The values [URGENT] on the enum `TicketPriority` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "TicketPriority_new" AS ENUM ('LOW', 'NORMAL', 'HIGH');
ALTER TABLE "Ticket" ALTER COLUMN "priority" DROP DEFAULT;
ALTER TABLE "Ticket" ALTER COLUMN "priority" TYPE "TicketPriority_new" USING ("priority"::text::"TicketPriority_new");
ALTER TYPE "TicketPriority" RENAME TO "TicketPriority_old";
ALTER TYPE "TicketPriority_new" RENAME TO "TicketPriority";
DROP TYPE "TicketPriority_old";
ALTER TABLE "Ticket" ALTER COLUMN "priority" SET DEFAULT 'NORMAL';
COMMIT;

-- DropIndex
DROP INDEX "Ticket_buyerId_status_idx";

-- DropIndex
DROP INDEX "TicketReply_ticketId_idx";

-- CreateIndex
CREATE INDEX "Ticket_id_buyerId_status_idx" ON "Ticket"("id", "buyerId", "status");

-- CreateIndex
CREATE INDEX "TicketReply_id_ticketId_idx" ON "TicketReply"("id", "ticketId");
