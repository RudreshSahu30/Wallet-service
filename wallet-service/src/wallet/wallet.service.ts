import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { PayViaWalletRequestDto, WalletDto } from './dto/wallet.dto';
import { UserService } from 'src/grpc/user-service/user-service.service';
import { TransactionType } from '@prisma/client';
import { IAuthUserPayload } from 'src/common/interface/request.interfacce';

@Injectable()
export class WalletService {
  constructor(
    private databaseService: DatabaseService,
    private userService: UserService,
  ) {}

  async createWallet(userId: string) {
    return this.databaseService.wallet.create({
      data: { userId },
    });
  }

  async getWallet(userId: string) {
    const wallet = await this.databaseService.wallet.findUnique({
      where: { userId },
    });
    if (!wallet) throw new NotFoundException('Wallet not found');
    return wallet;
  }

  async addBalance(userId: string, bodyData: WalletDto) {
    const { amount, description } = bodyData;

    const walletDetails = await this.databaseService.wallet.findUnique({
      where: { userId },
    });

    if (!walletDetails) {
      throw new NotFoundException('Wallet not enabled for this user');
    }

    // fetching user details
    const userDetails = await this.userService.getUserDetails({ userId });

    if (!userDetails) {
      throw new NotFoundException('User not found');
    }

    const { accountDetails } = userDetails?.payload || {};
    // checking account details
    if (!accountDetails?.length) {
      throw new BadRequestException(
        'Please add account details in your profile',
      );
    }

    const primaryAccountDetails = accountDetails?.find((acc) => {
      return acc.isPrimary === true;
    });
    const updateWallet = await this.databaseService.$transaction(
      async (prisma) => {
        const walletUpdated = await prisma.wallet.update({
          where: { id: walletDetails.id, userId },
          data: { balance: { increment: amount } },
        });

        const transactionId = this.generateTransactionId();
        console.log(transactionId);
        await prisma.transactionHistory.create({
          data: {
            toUserId: walletDetails.userId,
            fromUserId: walletDetails.userId,
            walletId: walletDetails.id,
            amount,
            transactionType: TransactionType.CREDIT,
            description,
            isTransfer: true,
            transactionId,
            transferDetails: JSON.stringify({
              description: 'SELF TRANSFER',
              amount: amount,
              userId: walletDetails.userId,
              accountNumber: primaryAccountDetails?.accountNumber,
              ifscCode: primaryAccountDetails?.ifscCode,
              bankName: primaryAccountDetails?.bankName,
            }),
          },
        });

        return walletUpdated;
      },
    );

    return updateWallet;
  }

  async payViaWallet(
    userData: IAuthUserPayload,
    bodyData: PayViaWalletRequestDto,
  ) {
    const wallet = await this.getWallet(userData.id);
    if (wallet.balance < bodyData.amount) {
      throw new BadRequestException('Insufficient balance');
    }

    if (!bodyData?.contactNumber && !bodyData?.receiverUpiId) {
      throw new BadRequestException(
        'Either contact number or UPI ID required to initiate payment',
      );
    }

    const { amount, contactNumber, receiverUpiId } = bodyData;

    const whereClause: { upiId?: string; contactNumber?: string } =
      contactNumber
        ? { contactNumber: contactNumber }
        : { upiId: receiverUpiId };
    const userDetailsResp = await this.userService.getUserDetails(whereClause);

    if (!userDetailsResp || !userDetailsResp?.success) {
      throw new NotFoundException('Invalid receiver details');
    }
    const userDetail = userDetailsResp?.payload;

    if (userDetail?.id || userDetail?.id === userData.id) {
      throw new BadRequestException(
        'Invalid receiver details, cannot pay to self',
      );
    }

    // check reciever wallet enabled or not
    const recieverWalletDetails = await this.databaseService.wallet.findUnique({
      where: { userId: userDetail?.id },
    });

    if (!recieverWalletDetails) {
      throw new NotFoundException('Receiver wallet not enabled');
    }

    const updateWallet = await this.databaseService.$transaction(
      async (prisma) => {
        const transactionId = this.generateTransactionId();
        console.log(transactionId);

        // update sender wallet
        const walletUpdated = await prisma.wallet.update({
          where: { userId: userData.id },
          data: { balance: { decrement: amount } },
        });

        await prisma.transactionHistory.create({
          data: {
            toUserId: userDetail?.id ?? '',
            fromUserId: userData.id,
            walletId: wallet.id,
            amount,
            transactionType: TransactionType.DEBIT,
            description: bodyData?.description,
            isTransfer: false,
            transactionId,
            transferDetails: JSON.stringify({
              description: 'PAYMENT VIA WALLET',
              amount: amount,
              userId: recieverWalletDetails.userId,
              ...whereClause,
            }),
          },
        });

        // update reciever wallet
        await prisma.wallet.update({
          where: { userId: recieverWalletDetails.userId },
          data: { balance: { increment: amount } },
        });

        await prisma.transactionHistory.create({
          data: {
            toUserId: recieverWalletDetails.userId,
            fromUserId: userData.id,
            walletId: recieverWalletDetails.id,
            amount,
            transactionType: TransactionType.CREDIT,
            description: null,
            isTransfer: false,
            transactionId,
            transferDetails: JSON.stringify({
              description: 'PAYMENT VIA WALLET',
              amount: amount,
              userId: userData.id,
            }),
          },
        });
        return walletUpdated;
      },
    );
    return updateWallet;
  }

  generateTransactionId(): string {
    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, ''); // e.g. 20250730
    const randomPart = Math.floor(10000 + Math.random() * 90000); // e.g. 45678
    return `TXN_${datePart}_${randomPart}`;
  }
}
