import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { PlatosService } from './platos.service';

@Controller('api/platos')
export class PlatosController {
  constructor(private readonly platosService: PlatosService) {}

  // Este GET ahora traerá datos reales de Atlas
  @Get()
  async findAll() {
    return await this.platosService.findAll();
  }

  // Este POST guardará un plato nuevo en la nube
  @Post()
  async create(@Body() data: any) {
    return await this.platosService.create(data);
  }
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.platosService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: any) {
    return await this.platosService.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.platosService.remove(id);
  }
  
}