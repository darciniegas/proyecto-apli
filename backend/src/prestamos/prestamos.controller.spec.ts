import { Body, Controller, Get, Post } from '@nestjs/common';

import { PrestamosService } from './prestamos.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';

@Controller('prestamos')
export class PrestamosController {
  constructor(private readonly prestamosService: PrestamosService) {}

  @Post()
  create(
    @Body()
    dto: CreatePrestamoDto,
  ) {
    return this.prestamosService.create(dto);
  }

  @Get()
  findAll() {
    return this.prestamosService.findAll();
  }
}
