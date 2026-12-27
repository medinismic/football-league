import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Team } from '../models/models';

@Injectable({ providedIn: 'root' })
export class TeamService {
  private http = inject(HttpClient);
  private url = '/api/teams';

  getAll() {
    return this.http.get<Team[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<Team>(`${this.url}/${id}`);
  }

  create(data: Partial<Team>) {
    return this.http.post<Team>(this.url, data);
  }

  update(id: number, data: Partial<Team>) {
    return this.http.put<Team>(`${this.url}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}
