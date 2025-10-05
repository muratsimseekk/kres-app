import { IsString, IsNotEmpty, IsOptional, IsArray } from 'class-validator';

export class CreateRaporDto {
  @IsString()
  @IsNotEmpty()
  ogrenciId: string;

  @IsString()
  @IsNotEmpty()
  baslik: string;

  @IsString()
  @IsNotEmpty()
  icerik: string;

  @IsArray()
  @IsOptional()
  mediaUrls?: string[];
}

