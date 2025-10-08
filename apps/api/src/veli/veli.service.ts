import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVeliDto } from './dto/create-veli.dto';

@Injectable()
export class VeliService {
  constructor(private prisma: PrismaService) {}

  async create(createVeliDto: CreateVeliDto) {
    const { tckn, ...otherData } = createVeliDto;
    
    // TCKN benzersizlik kontrolü
    const existingVeliByTc = await this.prisma.veli.findUnique({
      where: { tcNo: tckn },
    });

    if (existingVeliByTc) {
      throw new ConflictException('Bu TC Kimlik No ile kayıtlı veli zaten mevcut');
    }

    // Email benzersizlik kontrolü (eğer email verilmişse)
    if (createVeliDto.email) {
      const existingVeliByEmail = await this.prisma.veli.findUnique({
        where: { email: createVeliDto.email },
      });

      if (existingVeliByEmail) {
        throw new ConflictException('Bu email adresi ile kayıtlı veli zaten mevcut');
      }
    }

    const veli = await this.prisma.veli.create({
      data: {
        ...otherData,
        tcNo: tckn,
      },
      include: {
        VeliBag: {
          include: {
            Ogrenci: {
              include: {
                Sinif: true,
              },
            },
          },
        },
      },
    });

    return veli;
  }

  async findAll() {
    return this.prisma.veli.findMany({
      include: {
        VeliBag: {
          include: {
            Ogrenci: {
              include: {
                Sinif: true,
              },
            },
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const veli = await this.prisma.veli.findUnique({
      where: { id },
      include: {
        VeliBag: {
          include: {
            Ogrenci: {
              include: {
                Sinif: true,
              },
            },
          },
        },
      },
    });

    if (!veli) {
      throw new NotFoundException('Veli bulunamadı');
    }

    return veli;
  }

  async findByTCKN(tckn: string) {
    const veli = await this.prisma.veli.findUnique({
      where: { tcNo: tckn },
      include: {
        VeliBag: {
          include: {
            Ogrenci: {
              include: {
                Sinif: true,
              },
            },
          },
        },
      },
    });

    if (!veli) {
      throw new NotFoundException('Bu TC Kimlik No ile kayıtlı veli bulunamadı');
    }

    return veli;
  }

  async findByEmail(email: string) {
    const veli = await this.prisma.veli.findUnique({
      where: { email },
      include: {
        VeliBag: {
          include: {
            Ogrenci: {
              include: {
                Sinif: true,
              },
            },
          },
        },
      },
    });

    if (!veli) {
      throw new NotFoundException('Bu email adresi ile kayıtlı veli bulunamadı');
    }

    return veli;
  }

  async update(id: string, updateData: Partial<CreateVeliDto>) {
    const veli = await this.findOne(id);
    
    return this.prisma.veli.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    const veli = await this.findOne(id);
    
    return this.prisma.veli.delete({
      where: { id },
    });
  }
}