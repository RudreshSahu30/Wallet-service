-- AddForeignKey
ALTER TABLE "wallet"."transaction_histories" ADD CONSTRAINT "transaction_histories_walletId_fkey" FOREIGN KEY ("walletId") REFERENCES "wallet"."wallets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
