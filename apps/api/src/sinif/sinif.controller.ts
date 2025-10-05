import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SinifService } from './sinif.service';
import { CreateSinifDto } from './dto/create-sinif.dto';

@Controller('sinif')
export class SinifController {
  constructor(private readonly sinifService: SinifService) {}

  @Post()
  create(@Body() createSinifDto: CreateSinifDto) {
    return this.sinifService.create(createSinifDto);
  }

  @Get()
  findAll() {
    return this.sinifService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sinifService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreateSinifDto>) {
    return this.sinifService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sinifService.remove(id);
  }
}
