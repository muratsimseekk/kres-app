import { Module } from '@nestjs/common';
import { VeliOgrenciController } from './veli-ogrenci.controller';
import { VeliOgrenciService } from './veli-ogrenci.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [VeliOgrenciController],
  providers: [VeliOgrenciService],
})
export class VeliOgrenciModule {}
