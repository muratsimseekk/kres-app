import { Module } from '@nestjs/common';
import { VeliDashboardController } from './veli-dashboard.controller';
import { VeliDashboardService } from './veli-dashboard.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [VeliDashboardController],
  providers: [VeliDashboardService],
  exports: [VeliDashboardService],
})
export class VeliDashboardModule {}

