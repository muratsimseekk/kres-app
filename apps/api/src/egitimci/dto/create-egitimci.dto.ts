import { IsString, IsOptional, IsEmail } from 'class-validator';

export class CreateEgitimciDto {
  @IsString()
  tckn: string;

  @IsString()
  ad: string;

  @IsString()
  soyad: string;

  @IsOptional()
  @IsString()
  brans?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
