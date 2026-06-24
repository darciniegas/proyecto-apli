import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PrestamosService {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/prestamos`;

  getAll() {
    return this.http.get<any[]>(this.url);
  }

  create(data: any) {
    return this.http.post(this.url, data);
  }

  devolver(id: number) {
    return this.http.patch(`${this.url}/${id}/devolver`, {});
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

}