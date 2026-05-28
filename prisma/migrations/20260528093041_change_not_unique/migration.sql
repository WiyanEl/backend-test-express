-- DropIndex
DROP INDEX "Transaction_invoice_number_key";

-- AlterTable
ALTER TABLE "Transaction" ALTER COLUMN "invoice_number" DROP NOT NULL,
ALTER COLUMN "invoice_number" DROP DEFAULT;
