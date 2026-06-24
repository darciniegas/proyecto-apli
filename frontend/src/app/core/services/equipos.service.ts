import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Equipo } from '../../equipos/equipo.model';

@Injectable({
  providedIn: 'root'
})
export class EquiposService {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/equipos`;

  getAll() {
    return this.http.get<Equipo[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<Equipo>(`${this.url}/${id}`);
  }

  create(equipo: Equipo) {
    return this.http.post(this.url, equipo);
  }

  update(id: number, equipo: Equipo) {
    return this.http.patch(`${this.url}/${id}`, equipo);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

}