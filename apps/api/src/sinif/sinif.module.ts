import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { SinifController } from './sinif.controller';
import { SinifService } from './sinif.service';

@Module({
  imports: [PrismaModule],
  controllers: [SinifController],
  providers: [SinifService],
  exports: [SinifService],
})
export class SinifModule {}
