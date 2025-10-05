import { Module } from '@nestjs/common';
import { EgitimciDashboardController } from './egitimci-dashboard.controller';
import { EgitimciDashboardService } from './egitimci-dashboard.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [EgitimciDashboardController],
  providers: [EgitimciDashboardService],
  exports: [EgitimciDashboardService],
})
export class EgitimciDashboardModule {}

