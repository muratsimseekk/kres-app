import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EgitimciService } from './egitimci.service';
import { CreateEgitimciDto } from './dto/create-egitimci.dto';

@Controller('egitimci')
export class EgitimciController {
  constructor(private readonly egitimciService: EgitimciService) {}

  @Post()
  create(@Body() createEgitimciDto: CreateEgitimciDto) {
    return this.egitimciService.create(createEgitimciDto);
  }

  @Get()
  findAll() {
    return this.egitimciService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.egitimciService.findOne(id);
  }

  @Get('tc/:tckn')
  findByTCKN(@Param('tckn') tckn: string) {
    return this.egitimciService.findByTCKN(tckn);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreateEgitimciDto>) {
    return this.egitimciService.update(id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.egitimciService.remove(id);
  }
}
