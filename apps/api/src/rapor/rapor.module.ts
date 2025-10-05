import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { RaporController } from './rapor.controller';
import { RaporService } from './rapor.service';

@Module({
  imports: [PrismaModule],
  controllers: [RaporController],
  providers: [RaporService],
  exports: [RaporService],
})
export class RaporModule {}
