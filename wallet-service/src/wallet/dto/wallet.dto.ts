import { faker } from '@faker-js/faker';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNotEmpty, IsOptional, Max, MaxLength, Min } from 'class-validator';

export class UserDetailsDto {
  @Expose()
  @ApiProperty({
    description: 'User Id',
    example: faker.string.uuid(),
  })
  id: string;

  @Expose()
  @ApiProperty({
    description: 'User Name',
    example: faker.person.fullName(),
  })
  name: string;

  @Expose()
  @ApiProperty({
    description: 'User Email',
    example: faker.internet.email(),
  })
  email: string;

  @Expose()
  @ApiProperty({
    description: 'User Phone Number',
    example: faker.phone.number(),
  })
  contactNumber: string;

  @Expose()
  @ApiProperty({
    description: 'UPI ID',
    example: 'john.doe@upi',
  })
  upiId?: string;
}

export class WalletDto {
  @ApiProperty({
    description: 'Amount to be debited to the wallet',
    example: faker.number.int({ min: 10, max: 10000 }),
  })
  @Min(10)
  @Max(10000)
  @IsNotEmpty()
  amount: number;

  @ApiProperty({
    description: 'Description for the debit transaction',
    example: faker.lorem.sentence(),
  })
  @MaxLength(20)
  @IsOptional()
  description?: string;
}

export class WalletResponseDto {
  @Expose()
  @ApiProperty({
    description: 'User Id',
    example: faker.string.uuid(),
  })
  userId: string;

  @Expose()
  @ApiProperty({
    description: 'Wallet balance',
    example: faker.number.int(),
  })
  balance: number;

  @Expose()
  @ApiProperty({
    description: 'wallet Id',
    example: faker.string.uuid(),
  })
  walletId: string;
}

export class PayViaWalletRequestDto {
  @ApiProperty({
    description: 'Amount to be pay to the user',
    example: faker.number.int({ min: 10, max: 10000 }),
  })
  @Min(10)
  @Max(10000)
  @IsNotEmpty()
  amount: number;

  @ApiProperty({
    description: 'Description for the debit transaction',
    example: faker.lorem.sentence(),
  })
  @MaxLength(20)
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Reciever Phone Number',
    example: faker.phone.number(),
  })
  @IsOptional()
  contactNumber?: string;

  @ApiProperty({
    description: 'Reciever UPI ID',
    example: 'john.doe@upi',
  })
  @IsOptional()
  receiverUpiId?: string;
}

export class PayViaWalletResponseDto {
  @Expose()
  @ApiProperty({
    description: 'Pay Amount',
    example: faker.number.int(),
  })
  transactionAmount: number;

  @Expose()
  @ApiProperty({
    description: 'Reciever User Id',
    example: faker.string.uuid(),
  })
  toUserId: string;

  @Expose()
  @ApiProperty({
    description: 'Wallet balance',
    example: faker.number.int(),
  })
  balance: number;

  @Expose()
  @ApiProperty({
    description: 'wallet Id',
    example: faker.string.uuid(),
  })
  walletId: string;

  @Expose()
  @ApiProperty({
    description: 'Reciever user Details',
  })
  toUserDetails: UserDetailsDto;

  @Expose()
  @ApiProperty({
    description: 'Transaction Id',
    example: faker.string.alphanumeric(),
  })
  transactionId: string;
}
