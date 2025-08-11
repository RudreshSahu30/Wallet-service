-- CreateTable
CREATE TABLE "wallet"."transaction_histories" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "transactionType" TEXT NOT NULL DEFAULT 'DEBIT',
    "description" TEXT NOT NULL DEFAULT '',
    "walletId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "transaction_histories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "transaction_histories_userId_key" ON "wallet"."transaction_histories"("userId");
