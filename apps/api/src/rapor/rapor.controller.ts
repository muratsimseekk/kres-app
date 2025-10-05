import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RaporService } from './rapor.service';
import { CreateRaporDto } from './dto/create-rapor.dto';

@Controller('rapor')
export class RaporController {
  constructor(private readonly raporService: RaporService) {}

  @Post()
  create(@Body() createRaporDto: CreateRaporDto) {
    return this.raporService.create(createRaporDto);
  }

  @Get()
  findAll() {
    return this.raporService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.raporService.findOne(id);
  }

  @Get('ogrenci/:ogrenciId')
  findByOgrenci(@Param('ogrenciId') ogrenciId: string) {
    return this.raporService.findByOgrenci(ogrenciId);
  }

  @Get('egitimci/:egitimciId')
  findByEgitimci(@Param('egitimciId') egitimciId: string) {
    return this.raporService.findByEgitimci(egitimciId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreateRaporDto>) {
    return this.raporService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.raporService.remove(id);
  }
}
