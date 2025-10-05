import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRaporDto } from './dto/create-rapor.dto';

@Injectable()
export class EgitimciDashboardService {
  constructor(private prisma: PrismaService) {}

  /**
   * Eğitimcinin genel istatistiklerini getirir
   */
  async getSummary(egitimciId: string) {
    // Sınıf sayısı
    const sinifSayisi = await this.prisma.sinifEgitmen.count({
      where: { egitimciId },
    });

    // Öğrenci sayısı
    const ogrenciSayisi = await this.prisma.ogrenciEgitmen.count({
      where: { egitimciId },
    });

    // Son rapor tarihi
    const sonRapor = await this.prisma.rapor.findFirst({
      where: { egitimciId },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true, baslik: true },
    });

    return {
      sinifSayisi,
      ogrenciSayisi,
      sonRapor: sonRapor
        ? {
            tarih: sonRapor.createdAt,
            baslik: sonRapor.baslik,
          }
        : null,
    };
  }

  /**
   * Eğitimcinin sınıflarını getirir
   */
  async getClasses(egitimciId: string) {
    const siniflar = await this.prisma.sinif.findMany({
      where: {
        SinifEgitmen: {
          some: { egitimciId },
        },
      },
      include: {
        _count: {
          select: { Ogrenciler: true },
        },
      },
    });

    return siniflar.map((sinif) => ({
      id: sinif.id,
      ad: sinif.ad,
      sube: sinif.sube,
      donem: sinif.donem,
      seviye: sinif.seviye,
      ogrenciSayisi: sinif._count.Ogrenciler,
    }));
  }

  /**
   * Eğitimcinin öğrencilerini getirir
   */
  async getStudents(egitimciId: string) {
    const ogrenciler = await this.prisma.ogrenci.findMany({
      where: {
        OgrenciEgt: {
          some: { egitimciId },
        },
      },
      include: {
        Sinif: {
          select: {
            ad: true,
            sube: true,
          },
        },
        Raporlar: {
          where: { egitimciId },
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: {
            id: true,
            baslik: true,
            createdAt: true,
          },
        },
      },
    });

    return ogrenciler.map((ogrenci) => ({
      id: ogrenci.id,
      ad: ogrenci.ad,
      soyad: ogrenci.soyad,
      tcNo: ogrenci.tcNo,
      sinif: ogrenci.Sinif
        ? `${ogrenci.Sinif.ad}-${ogrenci.Sinif.sube}`
        : 'Sınıf atanmamış',
      sonRapor: ogrenci.Raporlar[0]
        ? {
            id: ogrenci.Raporlar[0].id,
            baslik: ogrenci.Raporlar[0].baslik,
            tarih: ogrenci.Raporlar[0].createdAt,
          }
        : null,
    }));
  }

  /**
   * Belirli bir sınıfın öğrencilerini getirir
   */
  async getClassStudents(egitimciId: string, sinifId: string) {
    // Önce eğitimcinin bu sınıfa atanmış olduğunu kontrol et
    const sinifEgitmen = await this.prisma.sinifEgitmen.findUnique({
      where: {
        sinifId_egitimciId: {
          sinifId,
          egitimciId,
        },
      },
    });

    if (!sinifEgitmen) {
      throw new NotFoundException('Bu sınıfa erişim yetkiniz yok');
    }

    const ogrenciler = await this.prisma.ogrenci.findMany({
      where: { sinifId },
      include: {
        Sinif: {
          select: {
            ad: true,
            sube: true,
          },
        },
        Raporlar: {
          where: { egitimciId },
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: {
            id: true,
            baslik: true,
            createdAt: true,
          },
        },
      },
    });

    return ogrenciler.map((ogrenci) => ({
      id: ogrenci.id,
      ad: ogrenci.ad,
      soyad: ogrenci.soyad,
      tcNo: ogrenci.tcNo,
      sinif: ogrenci.Sinif
        ? `${ogrenci.Sinif.ad}-${ogrenci.Sinif.sube}`
        : 'Sınıf atanmamış',
      sonRapor: ogrenci.Raporlar[0]
        ? {
            id: ogrenci.Raporlar[0].id,
            baslik: ogrenci.Raporlar[0].baslik,
            tarih: ogrenci.Raporlar[0].createdAt,
          }
        : null,
    }));
  }

  /**
   * Yeni rapor oluşturur
   */
  async createReport(egitimciId: string, dto: CreateRaporDto) {
    // Önce öğrencinin eğitimciye atanmış olduğunu kontrol et
    const ogrenciEgitmen = await this.prisma.ogrenciEgitmen.findUnique({
      where: {
        ogrenciId_egitimciId: {
          ogrenciId: dto.ogrenciId,
          egitimciId,
        },
      },
    });

    if (!ogrenciEgitmen) {
      throw new NotFoundException('Bu öğrenciye rapor yazma yetkiniz yok');
    }

    return await this.prisma.rapor.create({
      data: {
        ogrenciId: dto.ogrenciId,
        egitimciId,
        baslik: dto.baslik,
        icerik: dto.icerik,
        mediaUrls: dto.mediaUrls || [],
      },
      include: {
        Ogrenci: {
          select: {
            ad: true,
            soyad: true,
          },
        },
        Egitimci: {
          select: {
            ad: true,
            soyad: true,
            brans: true,
          },
        },
      },
    });
  }
}

