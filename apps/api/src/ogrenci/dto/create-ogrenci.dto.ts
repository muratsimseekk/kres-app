import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';

export class CreateOgrenciDto {
  @IsString()
  tckn: string;

  @IsString()
  ad: string;

  @IsString()
  soyad: string;

  @IsOptional()
  @IsDateString()
  dogumTarihi?: string;

  @IsString()
  sinifId: string;
}