import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { VeliService } from "./veli.service";
import { CreateVeliDto } from "./dto/create-veli.dto";

@Controller("veli")
export class VeliController {
  constructor(private readonly veliService: VeliService) {}

  @Post()
  create(@Body() createVeliDto: CreateVeliDto) {
    return this.veliService.create(createVeliDto);
  }

  @Get()
  findAll() {
    return this.veliService.findAll();
  }

  @Get("tc/:tckn")
  findByTCKN(@Param("tckn") tckn: string) {
    return this.veliService.findByTCKN(tckn);
  }

  @Get("email/:email")
  findByEmail(@Param("email") email: string) {
    return this.veliService.findByEmail(email);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.veliService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateData: Partial<CreateVeliDto>) {
    return this.veliService.update(id, updateData);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.veliService.remove(id);
  }
}
