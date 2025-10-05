import { IsString, IsOptional, IsArray } from 'class-validator';

export class CreateRaporDto {
  @IsString()
  ogrenciId: string;

  @IsOptional()
  @IsString()
  egitimciId?: string;

  @IsString()
  baslik: string;

  @IsString()
  icerik: string;

  @IsOptional()
  @IsArray()
  mediaUrls?: string[];
}
