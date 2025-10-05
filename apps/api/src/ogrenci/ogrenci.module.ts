import { Module } from '@nestjs/common';
import { OgrenciController } from './ogrenci.controller';
import { OgrenciService } from './ogrenci.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [OgrenciController],
  providers: [OgrenciService],
})
export class OgrenciModule {}
