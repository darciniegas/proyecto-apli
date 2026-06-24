import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  private http = inject(HttpClient);

  private url = `${environment.apiUrl}/users`;

  getAll() {
    return this.http.get<any[]>(this.url);
  }

  create(data: any) {
  return this.http.post(this.url, data);
}

  getById(id: number) {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  update(id: number, data: any) {
    return this.http.patch(`${this.url}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
   
}

