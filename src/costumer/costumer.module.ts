import { Module } from '@nestjs/common';
import { CostumerService } from './costumer.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CostumerController } from './costumer.controller';

@Module({
  providers: [CostumerService, PrismaService],
  exports: [CostumerService],
  controllers: [CostumerController],
})
export class CostumerModule {}
