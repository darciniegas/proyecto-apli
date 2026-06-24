import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { DashboardComponent } from './dashboard/dashboard';
import { UsuariosComponent } from './usuarios/usuarios';
import { EquiposComponent } from './equipos/equipos';
import { CategoriasComponent } from './categorias/categorias';
import { PrestamosComponent } from './prestamos/prestamos';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },

  { path: 'register', component: RegisterComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },

  {
    path: 'usuarios',
    component: UsuariosComponent,
    canActivate: [authGuard],
  },

  {
    path: 'equipos',
    component: EquiposComponent,
    canActivate: [authGuard],
  },

  {
    path: 'categorias',
    component: CategoriasComponent,
    canActivate: [authGuard],
  },

  {
    path: 'prestamos',
    component: PrestamosComponent,
    canActivate: [authGuard],
  },

  {
    path: '**',
    redirectTo: 'login',
  },
];