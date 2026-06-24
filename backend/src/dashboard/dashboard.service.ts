import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getResumen() {
    const totalUsuarios = await this.prisma.usuario.count();

    const totalEquipos = await this.prisma.equipo.count();

    const totalCategorias = await this.prisma.categoria.count();

    const totalPrestamos = await this.prisma.prestamo.count();

    const ultimosPrestamos = await this.prisma.prestamo.findMany({
      take: 5,
      orderBy: {
        fechaPrestamo: 'desc',
      },
      include: {
        usuario: true,
      },
    });

    return {
      totalUsuarios,
      totalEquipos,
      totalCategorias,
      totalPrestamos,
      ultimosPrestamos,
    };
  }
}
