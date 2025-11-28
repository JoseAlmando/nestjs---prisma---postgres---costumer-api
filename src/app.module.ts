import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { CostumerModule } from './costumer/costumer.module';

@Module({
  imports: [CostumerModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
