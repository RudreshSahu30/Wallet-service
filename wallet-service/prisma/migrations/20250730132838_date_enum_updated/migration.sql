/*
  Warnings:

  - You are about to drop the column `createdAt` on the `transaction_histories` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `transaction_histories` table. All the data in the column will be lost.
  - The `transactionType` column on the `transaction_histories` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `createdAt` on the `wallets` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `wallets` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "wallet"."TransactionType" AS ENUM ('DEBIT', 'CREDIT');

-- AlterTable
ALTER TABLE "wallet"."transaction_histories" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
DROP COLUMN "transactionType",
ADD COLUMN     "transactionType" "wallet"."TransactionType" NOT NULL DEFAULT 'DEBIT';

-- AlterTable
ALTER TABLE "wallet"."wallets" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
