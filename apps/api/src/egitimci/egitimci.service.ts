import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEgitimciDto } from './dto/create-egitimci.dto';

@Injectable()
export class EgitimciService {
  constructor(private prisma: PrismaService) {}

  async create(createEgitimciDto: CreateEgitimciDto) {
    const { tckn, ...otherData } = createEgitimciDto;
    
    // TCKN benzersizlik kontrolü
    const existingEgitimci = await this.prisma.egitimci.findUnique({
      where: { tcNo: tckn },
    });

    if (existingEgitimci) {
      throw new ConflictException('Bu TC Kimlik No ile kayıtlı eğitimci zaten mevcut');
    }

    const egitimci = await this.prisma.egitimci.create({
      data: {
        ...otherData,
        tcNo: tckn,
      },
      include: {
        SinifAtama: {
          include: {
            Sinif: true,
          },
        },
        OgrenciAtama: {
          include: {
            Ogrenci: true,
          },
        },
      },
    });

    return egitimci;
  }

  async findAll() {
    return this.prisma.egitimci.findMany({
      include: {
        SinifAtama: {
          include: {
            Sinif: true,
          },
        },
        OgrenciAtama: {
          include: {
            Ogrenci: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const egitimci = await this.prisma.egitimci.findUnique({
      where: { id },
      include: {
        SinifAtama: {
          include: {
            Sinif: true,
          },
        },
        OgrenciAtama: {
          include: {
            Ogrenci: true,
          },
        },
        Raporlar: {
          include: {
            Ogrenci: true,
          },
        },
      },
    });

    if (!egitimci) {
      throw new NotFoundException('Eğitimci bulunamadı');
    }

    return egitimci;
  }

  async findByTCKN(tckn: string) {
    const egitimci = await this.prisma.egitimci.findUnique({
      where: { tcNo: tckn },
      include: {
        SinifAtama: {
          include: {
            Sinif: true,
          },
        },
        OgrenciAtama: {
          include: {
            Ogrenci: true,
          },
        },
      },
    });

    if (!egitimci) {
      throw new NotFoundException('Bu TC Kimlik No ile kayıtlı eğitimci bulunamadı');
    }

    return egitimci;
  }

  async findByEmail(email: string) {
    const egitimci = await this.prisma.egitimci.findUnique({
      where: { email },
      include: {
        SinifAtama: {
          include: {
            Sinif: true,
          },
        },
        OgrenciAtama: {
          include: {
            Ogrenci: true,
          },
        },
      },
    });

    if (!egitimci) {
      throw new NotFoundException('Bu email adresi ile kayıtlı eğitimci bulunamadı');
    }

    return egitimci;
  }

  async update(id: string, updateData: Partial<CreateEgitimciDto>) {
    const egitimci = await this.findOne(id);
    
    return this.prisma.egitimci.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    const egitimci = await this.findOne(id);
    
    return this.prisma.egitimci.delete({
      where: { id },
    });
  }
}