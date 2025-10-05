import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { VeliModule } from './veli/veli.module';
import { OgrenciModule } from './ogrenci/ogrenci.module';
import { VeliOgrenciModule } from './veli-ogrenci/veli-ogrenci.module';
import { SinifModule } from './sinif/sinif.module';
import { EgitimciModule } from './egitimci/egitimci.module';
import { RaporModule } from './rapor/rapor.module';
import { EgitimciDashboardModule } from './egitimci-dashboard/egitimci-dashboard.module';
import { VeliDashboardModule } from './veli-dashboard/veli-dashboard.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    VeliModule,
    OgrenciModule,
    VeliOgrenciModule,
    SinifModule,
    EgitimciModule,
    RaporModule,
    EgitimciDashboardModule,
    VeliDashboardModule,
  ],
})
export class AppModule {}