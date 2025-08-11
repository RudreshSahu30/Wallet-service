/*
  Warnings:

  - A unique constraint covering the columns `[transaction_id]` on the table `transaction_histories` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `transaction_id` to the `transaction_histories` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "wallet"."transaction_histories" ADD COLUMN     "transaction_id" VARCHAR(17) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "transaction_histories_transaction_id_key" ON "wallet"."transaction_histories"("transaction_id");
