import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { PrestamosService } from '../core/services/prestamos.service';
import { UsersService } from '../core/services/users.service';
import { EquiposService } from '../core/services/equipos.service';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './prestamos.html',
  styleUrl: './prestamos.css',
})
export class PrestamosComponent {

  private prestamosService = inject(PrestamosService);
  private usersService = inject(UsersService);
  private equiposService = inject(EquiposService);
  private fb = inject(FormBuilder);

  prestamos: any[] = [];
  usuarios: any[] = [];
  equipos: any[] = [];

  form = this.fb.group({
    usuarioId: [null, Validators.required],
    equipoId: [null, Validators.required],
    cantidad: [1, Validators.required],
  });

  ngOnInit() {
    this.cargarTodo();
  }

  cargarTodo() {
    this.cargarPrestamos();

    this.usersService.getAll().subscribe(resp => this.usuarios = resp);

    this.equiposService.getAll().subscribe(resp => this.equipos = resp);
  }

  cargarPrestamos() {
    this.prestamosService.getAll().subscribe(resp => {
      this.prestamos = resp;
    });
  }

  guardar() {

    this.prestamosService.create(this.form.value).subscribe(() => {

      this.form.reset({
        cantidad: 1,
      });

      this.cargarPrestamos();

    });

  }

  devolver(id: number) {

    this.prestamosService.devolver(id).subscribe(() => {

      this.cargarPrestamos();

    });

  }

  eliminar(id: number) {

    if (!confirm('¿Eliminar préstamo?')) return;

    this.prestamosService.delete(id).subscribe(() => {

      this.cargarPrestamos();

    });

  }

}
