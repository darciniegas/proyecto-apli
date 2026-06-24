import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from '../layouts/navbar/navbar';
import { SidebarComponent } from '../layouts/sidebar/sidebar';
import { DashboardService } from '../core/services/dashboard.service';

interface PrestamoResumen {
  id: number;
  usuario: {
    nombre: string;
  };
  fechaPrestamo: string;
  estado: string;
}

interface DashboardResumen {
  totalUsuarios: number;
  totalEquipos: number;
  totalCategorias: number;
  totalPrestamos: number;
  ultimosPrestamos: PrestamoResumen[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    SidebarComponent,
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent implements OnInit {

  private dashboardService = inject(DashboardService);

  resumen: DashboardResumen = {
    totalUsuarios: 0,
    totalEquipos: 0,
    totalCategorias: 0,
    totalPrestamos: 0,
    ultimosPrestamos: [],
  };

  ngOnInit(): void {
    this.cargarResumen();
  }

  cargarResumen(): void {
    this.dashboardService.getResumen().subscribe({
      next: (resp: DashboardResumen) => {
        this.resumen = resp;
      },
      error: (err) => {
        console.error('Error cargando dashboard:', err);
      },
    });
  }
}