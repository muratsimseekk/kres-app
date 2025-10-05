import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVeliOgrenciLinkDto } from './dto/create-veli-ogrenci-link.dto';

@Injectable()
export class VeliOgrenciService {
  constructor(private prisma: PrismaService) {}

  async createLink(createLinkDto: CreateVeliOgrenciLinkDto) {
    const { veliTc, ogrenciTc, rol } = createLinkDto;
    
    // Veli ve öğrenci varlığını kontrol et
    const veli = await this.prisma.veli.findUnique({
      where: { tcNo: veliTc },
    });

    if (!veli) {
      throw new NotFoundException('Belirtilen TC ile veli bulunamadı');
    }

    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { tcNo: ogrenciTc },
    });

    if (!ogrenci) {
      throw new NotFoundException('Belirtilen TC ile öğrenci bulunamadı');
    }

    // Veli zaten bir öğrenciye bağlı mı kontrol et
    const existingVeliLink = await this.prisma.veliOgrenci.findUnique({
      where: { veliId: veli.id },
    });

    if (existingVeliLink) {
      throw new ConflictException('Bu veli zaten bir öğrenciye bağlı. Bir veli sadece bir öğrenciye bağlanabilir.');
    }

    // Öğrencinin mevcut veli sayısını kontrol et
    const ogrenciVeliCount = await this.prisma.veliOgrenci.count({
      where: { ogrenciId: ogrenci.id },
    });

    if (ogrenciVeliCount >= 2) {
      throw new ConflictException('Bu öğrencinin zaten 2 velisi var. Maksimum 2 veli eklenebilir.');
    }

    // Aynı rol zaten var mı kontrol et
    const existingRole = await this.prisma.veliOgrenci.findFirst({
      where: {
        ogrenciId: ogrenci.id,
        rol: rol,
      },
    });

    if (existingRole) {
      throw new ConflictException(`Bu öğrenci için ${rol} rolü zaten mevcut`);
    }

    // Bağlantıyı oluştur
    const link = await this.prisma.veliOgrenci.create({
      data: {
        veliId: veli.id,
        ogrenciId: ogrenci.id,
        rol: rol,
      },
      include: {
        Veli: true,
        Ogrenci: {
          include: {
            Sinif: true,
          },
        },
      },
    });

    return link;
  }

  async getOgrenciVeliler(ogrenciTc: string) {
    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { tcNo: ogrenciTc },
    });

    if (!ogrenci) {
      throw new NotFoundException('Belirtilen TC ile öğrenci bulunamadı');
    }

    const veliler = await this.prisma.veliOgrenci.findMany({
      where: { ogrenciId: ogrenci.id },
      include: {
        Veli: true,
      },
    });

    return {
      ogrenci: {
        id: ogrenci.id,
        ad: ogrenci.ad,
        soyad: ogrenci.soyad,
      },
      veliler: veliler.map(v => ({
        id: v.Veli.id,
        ad: v.Veli.ad,
        soyad: v.Veli.soyad,
        email: v.Veli.email,
        phone: v.Veli.phone,
        rol: v.rol,
      })),
    };
  }

  async removeLink(veliId: string, ogrenciId: string) {
    const link = await this.prisma.veliOgrenci.findFirst({
      where: {
        veliId: veliId,
        ogrenciId: ogrenciId,
      },
    });

    if (!link) {
      throw new NotFoundException('Veli-öğrenci bağlantısı bulunamadı');
    }

    return this.prisma.veliOgrenci.delete({
      where: {
        veliId_ogrenciId: {
          veliId: veliId,
          ogrenciId: ogrenciId,
        },
      },
    });
  }
}