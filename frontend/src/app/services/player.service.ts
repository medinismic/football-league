import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Player } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PlayerService {
  private http = inject(HttpClient);
  private url = '/api/players';

  getAll() {
    return this.http.get<Player[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<Player>(`${this.url}/${id}`);
  }

  create(data: Partial<Player>) {
    return this.http.post<Player>(this.url, data);
  }

  update(id: number, data: Partial<Player>) {
    return this.http.put<Player>(`${this.url}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}