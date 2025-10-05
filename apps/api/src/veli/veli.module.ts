import { Module } from '@nestjs/common';
import { VeliController } from './veli.controller';
import { VeliService } from './veli.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [VeliController],
  providers: [VeliService],
})
export class VeliModule {}
