import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CategoriasService } from '../core/services/categorias.service';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class CategoriasComponent {

  private categoriasService = inject(CategoriasService);
  private fb = inject(FormBuilder);

  categorias: any[] = [];

  editando = false;
  categoriaId = 0;

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: [''],
  });

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriasService.getAll().subscribe({
      next: (resp: any) => {
        this.categorias = resp;
      },
      error: console.error,
    });
  }

  guardar() {

    if (this.form.invalid) return;

    if (this.editando) {

      this.categoriasService.update(
        this.categoriaId,
        this.form.value as any,
      ).subscribe(() => {

        this.cancelar();
        this.cargarCategorias();

      });

    } else {

      this.categoriasService.create(
        this.form.value as any,
      ).subscribe(() => {

        this.form.reset();
        this.cargarCategorias();

      });

    }

  }

  editar(categoria: any) {

    this.editando = true;

    this.categoriaId = categoria.id;

    this.form.patchValue(categoria);

  }

  eliminar(id: number) {

    if (!confirm('¿Eliminar esta categoría?')) return;

    this.categoriasService.delete(id).subscribe(() => {

      this.cargarCategorias();

    });

  }

  cancelar() {

    this.editando = false;
    this.categoriaId = 0;
    this.form.reset();

  }

}