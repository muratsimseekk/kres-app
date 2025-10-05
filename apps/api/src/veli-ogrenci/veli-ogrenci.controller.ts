import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { VeliOgrenciService } from './veli-ogrenci.service';
import { CreateVeliOgrenciLinkDto } from './dto/create-veli-ogrenci-link.dto';

@Controller('veli-ogrenci')
export class VeliOgrenciController {
  constructor(private readonly veliOgrenciService: VeliOgrenciService) {}

  @Post('bagla')
  createLink(@Body() createLinkDto: CreateVeliOgrenciLinkDto) {
    return this.veliOgrenciService.createLink(createLinkDto);
  }

  @Get('ogrenci/:ogrenciTc')
  getOgrenciVeliler(@Param('ogrenciTc') ogrenciTc: string) {
    return this.veliOgrenciService.getOgrenciVeliler(ogrenciTc);
  }

  @Delete(':veliId/:ogrenciId')
  removeLink(@Param('veliId') veliId: string, @Param('ogrenciId') ogrenciId: string) {
    return this.veliOgrenciService.removeLink(veliId, ogrenciId);
  }
}