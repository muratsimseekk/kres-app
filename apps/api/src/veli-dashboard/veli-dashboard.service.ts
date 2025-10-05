import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VeliDashboardService {
  constructor(private prisma: PrismaService) {}

  /**
   * Velinin öğrencisini getirir
   */
  async getStudent(veliId: string) {
    // Velinin bağlı olduğu öğrenciyi bul
    const veliOgrenci = await this.prisma.veliOgrenci.findUnique({
      where: { veliId },
      include: {
        Ogrenci: {
          include: {
            Sinif: {
              select: {
                ad: true,
                sube: true,
                seviye: true,
              },
            },
          },
        },
      },
    });

    if (!veliOgrenci) {
      throw new NotFoundException('Bu veliye bağlı öğrenci bulunamadı');
    }

    const ogrenci = veliOgrenci.Ogrenci;

    return {
      id: ogrenci.id,
      ad: ogrenci.ad,
      soyad: ogrenci.soyad,
      tcNo: ogrenci.tcNo,
      dogumTarihi: ogrenci.dogumTarihi,
      sinif: ogrenci.Sinif
        ? {
            ad: ogrenci.Sinif.ad,
            sube: ogrenci.Sinif.sube,
            seviye: ogrenci.Sinif.seviye,
          }
        : null,
    };
  }

  /**
   * Velinin özet istatistiklerini getirir
   */
  async getSummary(veliId: string) {
    // Velinin öğrencisini bul
    const veliOgrenci = await this.prisma.veliOgrenci.findUnique({
      where: { veliId },
    });

    if (!veliOgrenci) {
      throw new NotFoundException('Bu veliye bağlı öğrenci bulunamadı');
    }

    const ogrenciId = veliOgrenci.ogrenciId;

    // Toplam rapor sayısı
    const raporSayisi = await this.prisma.rapor.count({
      where: { ogrenciId },
    });

    // Son rapor
    const sonRapor = await this.prisma.rapor.findFirst({
      where: { ogrenciId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        baslik: true,
        createdAt: true,
        Egitimci: {
          select: {
            ad: true,
            soyad: true,
            brans: true,
          },
        },
      },
    });

    // Öğrencinin sınıf arkadaşı sayısı
    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { id: ogrenciId },
      include: {
        Sinif: {
          include: {
            _count: {
              select: { Ogrenciler: true },
            },
          },
        },
      },
    });

    return {
      ogrenciSayisi: 1, // Her veli 1 öğrenciye bağlı
      raporSayisi,
      sinifMevcudu: ogrenci?.Sinif?._count?.Ogrenciler || 0,
      sonRapor: sonRapor
        ? {
            id: sonRapor.id,
            baslik: sonRapor.baslik,
            tarih: sonRapor.createdAt,
            egitimci: sonRapor.Egitimci
              ? `${sonRapor.Egitimci.ad} ${sonRapor.Egitimci.soyad} (${sonRapor.Egitimci.brans})`
              : 'Bilinmiyor',
          }
        : null,
    };
  }

  /**
   * Öğrencinin raporlarını getirir
   */
  async getReports(veliId: string) {
    // Velinin öğrencisini bul
    const veliOgrenci = await this.prisma.veliOgrenci.findUnique({
      where: { veliId },
    });

    if (!veliOgrenci) {
      throw new NotFoundException('Bu veliye bağlı öğrenci bulunamadı');
    }

    const raporlar = await this.prisma.rapor.findMany({
      where: { ogrenciId: veliOgrenci.ogrenciId },
      orderBy: { createdAt: 'desc' },
      include: {
        Egitimci: {
          select: {
            ad: true,
            soyad: true,
            brans: true,
          },
        },
      },
    });

    return raporlar.map((rapor) => ({
      id: rapor.id,
      baslik: rapor.baslik,
      icerik: rapor.icerik,
      mediaUrls: rapor.mediaUrls,
      tarih: rapor.createdAt,
      egitimci: rapor.Egitimci
        ? {
            ad: rapor.Egitimci.ad,
            soyad: rapor.Egitimci.soyad,
            brans: rapor.Egitimci.brans,
          }
        : null,
    }));
  }

  /**
   * Öğrencinin öğretmenlerini getirir
   */
  async getTeachers(veliId: string) {
    // Velinin öğrencisini bul
    const veliOgrenci = await this.prisma.veliOgrenci.findUnique({
      where: { veliId },
    });

    if (!veliOgrenci) {
      throw new NotFoundException('Bu veliye bağlı öğrenci bulunamadı');
    }

    // Öğrencinin eğitimcilerini getir
    const ogrenciEgitmenler = await this.prisma.ogrenciEgitmen.findMany({
      where: { ogrenciId: veliOgrenci.ogrenciId },
      include: {
        Egitimci: {
          select: {
            id: true,
            ad: true,
            soyad: true,
            brans: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    return ogrenciEgitmenler.map((oe) => ({
      id: oe.Egitimci.id,
      ad: oe.Egitimci.ad,
      soyad: oe.Egitimci.soyad,
      brans: oe.Egitimci.brans,
      email: oe.Egitimci.email,
      phone: oe.Egitimci.phone,
    }));
  }

  /**
   * Belirli bir raporu detaylı olarak getirir
   */
  async getReportDetail(veliId: string, raporId: string) {
    // Velinin öğrencisini bul
    const veliOgrenci = await this.prisma.veliOgrenci.findUnique({
      where: { veliId },
    });

    if (!veliOgrenci) {
      throw new NotFoundException('Bu veliye bağlı öğrenci bulunamadı');
    }

    // Raporu getir ve öğrenciye ait olduğunu doğrula
    const rapor = await this.prisma.rapor.findFirst({
      where: {
        id: raporId,
        ogrenciId: veliOgrenci.ogrenciId, // Güvenlik kontrolü
      },
      include: {
        Egitimci: {
          select: {
            ad: true,
            soyad: true,
            brans: true,
            email: true,
          },
        },
        Ogrenci: {
          select: {
            ad: true,
            soyad: true,
          },
        },
      },
    });

    if (!rapor) {
      throw new NotFoundException('Rapor bulunamadı veya erişim yetkiniz yok');
    }

    return {
      id: rapor.id,
      baslik: rapor.baslik,
      icerik: rapor.icerik,
      mediaUrls: rapor.mediaUrls,
      tarih: rapor.createdAt,
      ogrenci: {
        ad: rapor.Ogrenci.ad,
        soyad: rapor.Ogrenci.soyad,
      },
      egitimci: rapor.Egitimci
        ? {
            ad: rapor.Egitimci.ad,
            soyad: rapor.Egitimci.soyad,
            brans: rapor.Egitimci.brans,
            email: rapor.Egitimci.email,
          }
        : null,
    };
  }
}

