import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { UsersService } from '../core/services/users.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class UsuariosComponent {

  private usersService = inject(UsersService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  usuarios: any[] = [];

  usuarioId = 0;
  editando = false;

  form = this.fb.group({
    nombre: [''],
    apellido: [''],
    correo: [''],
    password: [''],
    rol: ['USUARIO'],
  });

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {

    this.usersService.getAll().subscribe({

      next: (resp: any[]) => {

        console.log('Usuarios:', resp);

        this.usuarios = [...resp];

        this.cdr.detectChanges();

      },

      error: (err) => {

        console.error('Error cargando usuarios:', err);

      }

    });

  }

  editar(usuario: any): void {

    this.editando = true;

    this.usuarioId = usuario.id;

    this.form.patchValue({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      correo: usuario.correo,
      password: '',
      rol: usuario.rol,
    });

    this.cdr.detectChanges();

  }

  guardar(): void {

    this.usersService.update(
      this.usuarioId,
      this.form.value
    ).subscribe({

      next: () => {

        alert('Usuario actualizado correctamente');

        this.cancelar();

        this.cargarUsuarios();

      },

      error: (err) => {

        console.error(err);

        alert('No fue posible actualizar el usuario');

      }

    });

  }

  eliminar(id: number): void {

    if (!confirm('¿Desea eliminar este usuario?')) {
      return;
    }

    this.usersService.delete(id).subscribe({

      next: () => {

        alert('Usuario eliminado');

        this.cargarUsuarios();

      },

      error: (err) => {

        console.error(err);

        alert('No fue posible eliminar el usuario');

      }

    });

  }

  cancelar(): void {

    this.editando = false;

    this.usuarioId = 0;

    this.form.reset({
      rol: 'USUARIO'
    });

    this.cdr.detectChanges();

  }

  crear(): void {

    this.usersService.create(this.form.value).subscribe({

      next: () => {

        alert('Usuario creado');

        this.form.reset({
          rol: 'USUARIO'
        });

        this.cargarUsuarios();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}