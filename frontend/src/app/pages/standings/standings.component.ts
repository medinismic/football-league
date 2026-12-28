import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StandingsService } from '../../services/standings.service';
import { StandingRow } from '../../models/models';

@Component({
  selector: 'app-standings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './standings.component.html',
  styleUrl: './standings.component.css',
})
export class StandingsComponent implements OnInit {
  private standingsService = inject(StandingsService);

  standings: StandingRow[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadStandings();
  }

  loadStandings(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.standingsService.getAll().subscribe({
      next: (data) => {
        this.standings = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Greška pri učitavanju tabele.';
        this.isLoading = false;
      },
    });
  }
}