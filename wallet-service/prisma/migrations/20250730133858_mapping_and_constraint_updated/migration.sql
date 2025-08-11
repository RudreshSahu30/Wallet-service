/*
  Warnings:

  - You are about to drop the column `transactionType` on the `transaction_histories` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `transaction_histories` table. All the data in the column will be lost.
  - You are about to drop the column `walletId` on the `transaction_histories` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `wallets` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[user_id]` on the table `wallets` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `user_id` to the `transaction_histories` table without a default value. This is not possible if the table is not empty.
  - Added the required column `wallet_id` to the `transaction_histories` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `wallets` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "wallet"."transaction_histories" DROP CONSTRAINT "transaction_histories_walletId_fkey";

-- DropIndex
DROP INDEX "wallet"."transaction_histories_userId_key";

-- DropIndex
DROP INDEX "wallet"."wallets_userId_key";

-- AlterTable
ALTER TABLE "wallet"."transaction_histories" DROP COLUMN "transactionType",
DROP COLUMN "userId",
DROP COLUMN "walletId",
ADD COLUMN     "transaction_type" "wallet"."TransactionType" NOT NULL DEFAULT 'DEBIT',
ADD COLUMN     "user_id" TEXT NOT NULL,
ADD COLUMN     "wallet_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "wallet"."wallets" DROP COLUMN "userId",
ADD COLUMN     "user_id" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "wallets_user_id_key" ON "wallet"."wallets"("user_id");

-- AddForeignKey
ALTER TABLE "wallet"."transaction_histories" ADD CONSTRAINT "transaction_histories_wallet_id_fkey" FOREIGN KEY ("wallet_id") REFERENCES "wallet"."wallets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
