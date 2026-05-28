/*
  Warnings:

  - A unique constraint covering the columns `[invoice_number]` on the table `Transaction` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `invoice_number` to the `Transaction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "invoice_number" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Transaction_invoice_number_key" ON "Transaction"("invoice_number");
