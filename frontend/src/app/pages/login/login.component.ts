import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;
  isRegisterMode = false;

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
  }

  onSubmit(): void {
    if (this.isRegisterMode && !this.name.trim()) {
      this.errorMessage = 'Unesite ime.';
      return;
    }

    if (!this.email || !this.password) {
      this.errorMessage = 'Unesite email i lozinku.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const request$ = this.isRegisterMode
      ? this.authService.register(this.name.trim(), this.email, this.password)
      : this.authService.login(this.email, this.password);

    request$.subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage =
          err?.error?.message ||
          (this.isRegisterMode
            ? 'Greška pri registraciji.'
            : 'Pogrešan email ili lozinka.');
      },
    });
  }
}