import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OgrenciService } from './ogrenci.service';
import { CreateOgrenciDto } from './dto/create-ogrenci.dto';

@Controller('ogrenci')
export class OgrenciController {
  constructor(private readonly ogrenciService: OgrenciService) {}

  @Post()
  create(@Body() createOgrenciDto: CreateOgrenciDto) {
    return this.ogrenciService.create(createOgrenciDto);
  }

  @Get()
  findAll() {
    return this.ogrenciService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ogrenciService.findOne(id);
  }

  @Get('tc/:tckn')
  findByTCKN(@Param('tckn') tckn: string) {
    return this.ogrenciService.findByTCKN(tckn);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreateOgrenciDto>) {
    return this.ogrenciService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ogrenciService.remove(id);
  }
}