import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatchService } from '../../services/match.service';
import { AuthService } from '../../services/auth.service';
import { Match } from '../../models/models';
import { TeamBadgeComponent } from '../../components/team-badge/team-badge.component';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule, FormsModule, TeamBadgeComponent],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css',
})
export class MatchesComponent implements OnInit {
  private matchService = inject(MatchService);
  auth = inject(AuthService);

  matches: Match[] = [];
  rounds: number[] = [];
  selectedRound = 0; // 0 = sva kola
  isLoading = true;
  errorMessage = '';

  editingMatchId: number | null = null;
  editHomeGoals = 0;
  editAwayGoals = 0;
  isSaving = false;

  ngOnInit(): void {
    this.loadMatches();
  }

  loadMatches(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.matchService.getAll().subscribe({
      next: (data) => {
        this.matches = data;
        this.rounds = [...new Set(data.map((m) => m.round))].sort((a, b) => a - b);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Greška pri učitavanju utakmica.';
        this.isLoading = false;
      },
    });
  }

  get filteredMatches(): Match[] {
    if (this.selectedRound === 0) {
      return this.matches;
    }
    return this.matches.filter((m) => m.round === Number(this.selectedRound));
  }

  startEdit(match: Match): void {
    this.editingMatchId = match.id;
    this.editHomeGoals = match.homeGoals ?? 0;
    this.editAwayGoals = match.awayGoals ?? 0;
  }

  cancelEdit(): void {
    this.editingMatchId = null;
  }

  saveScore(match: Match): void {
    this.isSaving = true;
    this.matchService
      .update(match.id, {
        homeGoals: this.editHomeGoals,
        awayGoals: this.editAwayGoals,
        status: 'played',
      })
      .subscribe({
        next: () => {
          this.editingMatchId = null;
          this.isSaving = false;
          this.loadMatches();
        },
        error: () => {
          this.errorMessage = 'Greška pri čuvanju rezultata.';
          this.isSaving = false;
        },
      });
  }
}