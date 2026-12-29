import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http
      .post<{ token: string }>('/api/auth/login', { email, password })
      .pipe(tap((res) => localStorage.setItem('token', res.token)));
  }

  register(name: string, email: string, password: string) {
    return this.http
      .post<{ token: string }>('/api/auth/register', { name, email, password })
      .pipe(tap((res) => localStorage.setItem('token', res.token)));
  }

  logout() {
    localStorage.removeItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    return this.getToken() !== null;
  }
}
