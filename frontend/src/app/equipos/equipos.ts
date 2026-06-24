import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CategoriasService } from '../core/services/categorias.service';
import { EquiposService } from '../core/services/equipos.service';

@Component({
  selector: 'app-equipos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './equipos.html',
  styleUrl: './equipos.css',
})
export class EquiposComponent {

  private equiposService = inject(EquiposService);
  private fb = inject(FormBuilder);

  equipos: any[] = [];

  editando = false;
  equipoId = 0;

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: [''],
    marca: ['', Validators.required],
    serial: ['', Validators.required],
    cantidad: [1, Validators.required],
    disponibles: [1, Validators.required],
    categoriaId: [1, Validators.required],
  });

  ngOnInit() {
    this.cargarEquipos();
  }
   private categoriasService = inject(CategoriasService);

   categorias: any[] = [];
  cargarCategorias() {
   this.categoriasService.getAll().subscribe({
     next: (resp: any) => {
      this.categorias = resp;
      },
     error: console.error,
    });
   }
  cargarEquipos() {
    this.equiposService.getAll().subscribe({
      next: (resp: any) => {
        this.equipos = resp;
      },
      error: console.error,
    });
  }

  guardar() {

    if (this.form.invalid) return;

    if (this.editando) {

      this.equiposService.update(
        this.equipoId,
        this.form.value as any,
      ).subscribe(() => {

        this.cancelar();

        this.cargarEquipos();

      });

    } else {

      this.equiposService.create(
        this.form.value as any,
      ).subscribe(() => {

        this.form.reset();

        this.cargarEquipos();

      });

    }

  }

  editar(equipo: any) {

    this.editando = true;

    this.equipoId = equipo.id;

    this.form.patchValue(equipo);

  }

  eliminar(id: number) {

    if (!confirm('¿Eliminar este equipo?')) return;

    this.equiposService.delete(id).subscribe(() => {

      this.cargarEquipos();

    });

  }

  cancelar() {

    this.editando = false;

    this.equipoId = 0;

    this.form.reset();

  }

}