import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Categorías
  await prisma.categoria.createMany({
    data: [
      { nombre: 'Computadores', descripcion: 'Equipos de escritorio' },
      { nombre: 'Portátiles', descripcion: 'Computadores portátiles' },
      { nombre: 'Impresoras', descripcion: 'Equipos de impresión' },
      { nombre: 'VideoBeam', descripcion: 'Proyectores multimedia' },
      { nombre: 'Redes', descripcion: 'Equipos de comunicaciones' },
      { nombre: 'Accesorios', descripcion: 'Periféricos y complementos' },
      { nombre: 'Tablets', descripcion: 'Dispositivos móviles' },
      { nombre: 'Monitores', descripcion: 'Pantallas LCD y LED' },
    ],
  });

  await prisma.equipo.createMany({
    data: [
      {
        nombre: 'Dell Optiplex 7090',
        marca: 'Dell',
        serial: 'DL001',
        descripcion: 'Computador laboratorio',
        cantidad: 20,
        disponibles: 20,
        estado: 'DISPONIBLE',
        categoriaId: 1,
      },
    ],
  });

  // Usuarios (10) — con campos completos
  const hashedPassword = await bcrypt.hash('123456', 10);
  await prisma.usuario.createMany({
    data: [
      {
        nombre: 'Daniel',
        apellido: 'Arciniegas',
        correo: 'dan@gmail.com',
        rol: 'ADMIN',
        password: 'daniel123',
      },
      {
        nombre: 'Laura',
        apellido: 'Martínez',
        correo: 'laura@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Carlos',
        apellido: 'López',
        correo: 'carlos@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Ana',
        apellido: 'Torres',
        correo: 'ana@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Pedro',
        apellido: 'Ramírez',
        correo: 'pedro@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Sofia',
        apellido: 'Hernández',
        correo: 'sofia@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Luis',
        apellido: 'Morales',
        correo: 'luis@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Marta',
        apellido: 'Jiménez',
        correo: 'marta@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Jorge',
        apellido: 'Castro',
        correo: 'jorge@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
      {
        nombre: 'Camila',
        apellido: 'Vargas',
        correo: 'camila@gmail.com',
        rol: 'USUARIO',
        password: hashedPassword,
      },
    ],
  });

  await prisma.prestamo.createMany({
    data: [
      {
        usuarioId: 2,
        estado: 'APROBADO',
        fechaPrestamo: new Date(),
        fechaDevolucion: null,
      },
      {
        usuarioId: 3,
        estado: 'DEVUELTO',
        fechaPrestamo: new Date(),
        fechaDevolucion: new Date(),
      },
      {
        usuarioId: 4,
        estado: 'APROBADO',
        fechaPrestamo: new Date(),
        fechaDevolucion: null,
      },
      {
        usuarioId: 5,
        estado: 'DEVUELTO',
        fechaPrestamo: new Date(),
        fechaDevolucion: new Date(),
      },
    ],
  });

  await prisma.detallePrestamo.createMany({
    data: [
      {
        prestamoId: 1,
        equipoId: 1,
        cantidad: 2,
      },
      {
        prestamoId: 1,
        equipoId: 3,
        cantidad: 1,
      },
      {
        prestamoId: 2,
        equipoId: 5,
        cantidad: 1,
      },
      {
        prestamoId: 3,
        equipoId: 10,
        cantidad: 2,
      },
      {
        prestamoId: 4,
        equipoId: 15,
        cantidad: 1,
      },
    ],
  });
}

main()
  .then(() =>
    console.log(
      'Seed ejecutado correctamente con categorías, equipos, usuarios y préstamos',
    ),
  )
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
