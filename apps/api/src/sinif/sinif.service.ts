import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSinifDto } from './dto/create-sinif.dto';

@Injectable()
export class SinifService {
  constructor(private prisma: PrismaService) {}

  async create(createSinifDto: CreateSinifDto) {
    return this.prisma.sinif.create({
      data: createSinifDto,
    });
  }

  async findAll() {
    return this.prisma.sinif.findMany({
      include: {
        Ogrenciler: true,
        SinifEgitmen: {
          include: {
            Egitimci: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.sinif.findUnique({
      where: { id },
      include: {
        Ogrenciler: true,
        SinifEgitmen: {
          include: {
            Egitimci: true,
          },
        },
      },
    });
  }

  async update(id: string, updateData: Partial<CreateSinifDto>) {
    return this.prisma.sinif.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    return this.prisma.sinif.delete({
      where: { id },
    });
  }
}
