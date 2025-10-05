import { IsString, IsOptional, IsInt, Min, Max } from 'class-validator';

export class CreateSinifDto {
  @IsString()
  ad: string;

  @IsString()
  sube: string;

  @IsOptional()
  @IsString()
  donem?: string;

  @IsOptional()
  @IsString()
  seviye?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  kapasite?: number;

  @IsOptional()
  @IsString()
  oda?: string;
}
