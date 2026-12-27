import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StandingRow } from '../models/models';

@Injectable({ providedIn: 'root' })
export class StandingsService {
  private http = inject(HttpClient);

  getAll() {
    return this.http.get<StandingRow[]>('/api/standings');
  }
}