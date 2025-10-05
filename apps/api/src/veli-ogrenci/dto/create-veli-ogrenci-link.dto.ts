import { IsString, IsEnum } from 'class-validator';
import { VeliRol } from '@prisma/client';

export class CreateVeliOgrenciLinkDto {
  @IsString()
  veliTc: string;

  @IsString()
  ogrenciTc: string;

  @IsEnum(VeliRol)
  rol: VeliRol;
}