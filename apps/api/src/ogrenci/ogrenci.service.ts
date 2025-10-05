import {
  Injectable,
  ConflictException,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateOgrenciDto } from "./dto/create-ogrenci.dto";

@Injectable()
export class OgrenciService {
  constructor(private prisma: PrismaService) {}

  async create(createOgrenciDto: CreateOgrenciDto) {
    const { tckn, ...otherData } = createOgrenciDto;

    // TCKN benzersizlik kontrolü
    const existingOgrenci = await this.prisma.ogrenci.findUnique({
      where: { tcNo: tckn },
    });

    if (existingOgrenci) {
      throw new ConflictException(
        "Bu TC Kimlik No ile kayıtlı öğrenci zaten mevcut"
      );
    }

    // Sınıf varlığını kontrol et
    const sinif = await this.prisma.sinif.findUnique({
      where: { id: createOgrenciDto.sinifId },
    });

    if (!sinif) {
      throw new NotFoundException("Belirtilen sınıf bulunamadı");
    }

    const ogrenci = await this.prisma.ogrenci.create({
      data: {
        ...otherData,
        tcNo: tckn,
        dogumTarihi: createOgrenciDto.dogumTarihi
          ? new Date(createOgrenciDto.dogumTarihi)
          : null,
      },
      include: {
        Sinif: true,
        VeliBag: {
          include: {
            Veli: true,
          },
        },
      },
    });

    return ogrenci;
  }

  async findAll() {
    return this.prisma.ogrenci.findMany({
      include: {
        Sinif: true,
        VeliBag: {
          include: {
            Veli: true,
          },
        },
        OgrenciEgt: {
          include: {
            Egitimci: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { id },
      include: {
        Sinif: true,
        VeliBag: {
          include: {
            Veli: true,
          },
        },
        OgrenciEgt: {
          include: {
            Egitimci: true,
          },
        },
        Raporlar: {
          include: {
            Egitimci: true,
          },
        },
      },
    });

    if (!ogrenci) {
      throw new NotFoundException("Öğrenci bulunamadı");
    }

    return ogrenci;
  }

  async findByTCKN(tckn: string) {
    const ogrenci = await this.prisma.ogrenci.findUnique({
      where: { tcNo: tckn },
      include: {
        Sinif: true,
        VeliBag: {
          include: {
            Veli: true,
          },
        },
      },
    });

    if (!ogrenci) {
      throw new NotFoundException(
        "Bu TC Kimlik No ile kayıtlı öğrenci bulunamadı"
      );
    }

    return ogrenci;
  }

  async update(id: string, updateData: Partial<CreateOgrenciDto>) {
    const ogrenci = await this.findOne(id);

    return this.prisma.ogrenci.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    const ogrenci = await this.findOne(id);

    return this.prisma.ogrenci.delete({
      where: { id },
    });
  }
}
