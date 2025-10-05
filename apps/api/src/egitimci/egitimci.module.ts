import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { EgitimciController } from './egitimci.controller';
import { EgitimciService } from './egitimci.service';

@Module({
  imports: [PrismaModule],
  controllers: [EgitimciController],
  providers: [EgitimciService],
  exports: [EgitimciService],
})
export class EgitimciModule {}
