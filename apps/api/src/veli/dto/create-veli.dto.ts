import { IsString, IsOptional, IsEmail } from 'class-validator';

export class CreateVeliDto {
  @IsString()
  tckn: string;

  @IsString()
  ad: string;

  @IsString()
  soyad: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}