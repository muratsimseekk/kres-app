import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRaporDto } from './dto/create-rapor.dto';

@Injectable()
export class RaporService {
  constructor(private prisma: PrismaService) {}

  async create(createRaporDto: CreateRaporDto) {
    // Öğrenci varlığını kontrol et
    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { id: createRaporDto.ogrenciId },
    });

    if (!ogrenci) {
      throw new NotFoundException('Belirtilen öğrenci bulunamadı');
    }

    // Eğitimci varlığını kontrol et (eğer verilmişse)
    if (createRaporDto.egitimciId) {
      const egitimci = await this.prisma.egitimci.findUnique({
        where: { id: createRaporDto.egitimciId },
      });

      if (!egitimci) {
        throw new NotFoundException('Belirtilen eğitimci bulunamadı');
      }
    }

    const rapor = await this.prisma.rapor.create({
      data: {
        ...createRaporDto,
        mediaUrls: createRaporDto.mediaUrls ? JSON.stringify(createRaporDto.mediaUrls) : null,
      },
      include: {
        Ogrenci: {
          include: {
            Sinif: true,
          },
        },
        Egitimci: true,
      },
    });

    return rapor;
  }

  async findAll() {
    return this.prisma.rapor.findMany({
      include: {
        Ogrenci: {
          include: {
            Sinif: true,
          },
        },
        Egitimci: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const rapor = await this.prisma.rapor.findUnique({
      where: { id },
      include: {
        Ogrenci: {
          include: {
            Sinif: true,
          },
        },
        Egitimci: true,
      },
    });

    if (!rapor) {
      throw new NotFoundException('Rapor bulunamadı');
    }

    return rapor;
  }

  async findByOgrenci(ogrenciId: string) {
    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { id: ogrenciId },
    });

    if (!ogrenci) {
      throw new NotFoundException('Belirtilen öğrenci bulunamadı');
    }

    return this.prisma.rapor.findMany({
      where: { ogrenciId },
      include: {
        Ogrenci: {
          include: {
            Sinif: true,
          },
        },
        Egitimci: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByEgitimci(egitimciId: string) {
    const egitimci = await this.prisma.egitimci.findUnique({
      where: { id: egitimciId },
    });

    if (!egitimci) {
      throw new NotFoundException('Belirtilen eğitimci bulunamadı');
    }

    return this.prisma.rapor.findMany({
      where: { egitimciId },
      include: {
        Ogrenci: {
          include: {
            Sinif: true,
          },
        },
        Egitimci: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async update(id: string, updateData: Partial<CreateRaporDto>) {
    const rapor = await this.findOne(id);
    
    return this.prisma.rapor.update({
      where: { id },
      data: {
        ...updateData,
        mediaUrls: updateData.mediaUrls ? JSON.stringify(updateData.mediaUrls) : undefined,
      },
    });
  }

  async remove(id: string) {
    const rapor = await this.findOne(id);
    
    return this.prisma.rapor.delete({
      where: { id },
    });
  }
}
