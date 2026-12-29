import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Match } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MatchService {
  private http = inject(HttpClient);
  private url = '/api/matches';

  getAll() {
    return this.http.get<Match[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<Match>(`${this.url}/${id}`);
  }

  create(data: Partial<Match>) {
    return this.http.post<Match>(this.url, data);
  }

  update(id: number, data: Partial<Match> & { scorerIds?: number[] }) {
    return this.http.put<Match>(`${this.url}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  generateSchedule() {
    return this.http.post<{ message: string; count: number }>(`${this.url}/generate`, {});
  }

  resetLeague() {
    return this.http.delete<{ message: string }>(`${this.url}/reset`);
  }
}