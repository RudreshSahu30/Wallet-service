/*
  Warnings:

  - You are about to drop the column `user_id` on the `transaction_histories` table. All the data in the column will be lost.
  - Added the required column `from_user_id` to the `transaction_histories` table without a default value. This is not possible if the table is not empty.
  - Added the required column `to_user_id` to the `transaction_histories` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "wallet"."transaction_histories" DROP COLUMN "user_id",
ADD COLUMN     "from_user_id" TEXT NOT NULL,
ADD COLUMN     "is_transfer" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "to_user_id" TEXT NOT NULL,
ADD COLUMN     "transfer_details" JSONB;
