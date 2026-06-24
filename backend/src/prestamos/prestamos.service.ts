import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { EstadoEquipo, EstadoPrestamo } from '@prisma/client';

@Injectable()
export class PrestamosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePrestamoDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: dto.usuarioId },
    });

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const equipo = await this.prisma.equipo.findUnique({
      where: { id: dto.equipoId },
    });

    if (!equipo) {
      throw new NotFoundException('Equipo no encontrado');
    }

    if (equipo.disponibles < dto.cantidad) {
      throw new BadRequestException('No hay suficientes equipos disponibles');
    }

    const prestamo = await this.prisma.prestamo.create({
      data: {
        usuarioId: dto.usuarioId,
        estado: EstadoPrestamo.APROBADO,
      },
    });

    await this.prisma.detallePrestamo.create({
      data: {
        prestamoId: prestamo.id,
        equipoId: dto.equipoId,
        cantidad: dto.cantidad,
      },
    });

    const disponibles = equipo.disponibles - dto.cantidad;

    await this.prisma.equipo.update({
      where: { id: equipo.id },
      data: {
        disponibles,
        estado:
          disponibles === 0 ? EstadoEquipo.PRESTADO : EstadoEquipo.DISPONIBLE,
      },
    });

    return {
      mensaje: 'Préstamo registrado correctamente',
      prestamo,
    };
  }

  findAll() {
    return this.prisma.prestamo.findMany({
      include: {
        usuario: true,
        detalles: {
          include: {
            equipo: true,
          },
        },
      },
      orderBy: {
        fechaPrestamo: 'desc',
      },
    });
  }

  findOne(id: number) {
    return this.prisma.prestamo.findUnique({
      where: { id },
      include: {
        usuario: true,
        detalles: {
          include: {
            equipo: true,
          },
        },
      },
    });
  }

  async devolver(id: number) {
    const prestamo = await this.prisma.prestamo.findUnique({
      where: { id },
      include: {
        detalles: true,
      },
    });

    if (!prestamo) {
      throw new NotFoundException('Préstamo no encontrado');
    }

    for (const detalle of prestamo.detalles) {
      const equipo = await this.prisma.equipo.findUnique({
        where: {
          id: detalle.equipoId,
        },
      });

      if (!equipo) continue;

      await this.prisma.equipo.update({
        where: {
          id: equipo.id,
        },
        data: {
          disponibles: equipo.disponibles + detalle.cantidad,
          estado: EstadoEquipo.DISPONIBLE,
        },
      });
    }

    return this.prisma.prestamo.update({
      where: { id },
      data: {
        estado: EstadoPrestamo.DEVUELTO,
        fechaDevolucion: new Date(),
      },
    });
  }

  remove(id: number) {
    return this.prisma.prestamo.delete({
      where: { id },
    });
  }
}
