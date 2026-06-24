import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';

@Injectable()
export class EquiposService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateEquipoDto) {
    return this.prisma.equipo.create({
      data: {
        nombre: dto.nombre,
        descripcion: dto.descripcion,
        marca: dto.marca,
        serial: dto.serial,
        cantidad: dto.cantidad,
        disponibles: dto.disponibles,

        categoria: {
          connect: {
            id: dto.categoriaId,
          },
        },
      },
      include: {
        categoria: true,
      },
    });
  }

  findAll() {
    return this.prisma.equipo.findMany({
      include: {
        categoria: true,
      },
      orderBy: {
        nombre: 'asc',
      },
    });
  }

  findOne(id: number) {
    return this.prisma.equipo.findUnique({
      where: { id },
      include: {
        categoria: true,
      },
    });
  }

  remove(id: number) {
    return this.prisma.equipo.delete({
      where: { id },
    });
  }
  async update(id: number, dto: UpdateEquipoDto) {
    return this.prisma.equipo.update({
      where: { id },
      data: dto,
      include: {
        categoria: true,
      },
    });
  }
}
