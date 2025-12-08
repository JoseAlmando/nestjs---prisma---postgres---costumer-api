import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CustomerController } from './customer.controller';

@Module({
  providers: [CustomerService, PrismaService],
  exports: [CustomerService],
  controllers: [CustomerController],
})
export class CustomerModule {}
