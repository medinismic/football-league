import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatchService } from '../../services/match.service';
import { PlayerService } from '../../services/player.service';
import { AuthService } from '../../services/auth.service';
import { Match, Player } from '../../models/models';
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
  private playerService = inject(PlayerService);
  auth = inject(AuthService);

  matches: Match[] = [];
  rounds: number[] = [];
  selectedRound = 1;
  isLoading = true;
  errorMessage = '';

  editingMatchId: number | null = null;
  editHomeGoals = 0;
  editAwayGoals = 0;
  homePlayers: Player[] = [];
  awayPlayers: Player[] = [];
  homeScorers: (number | null)[] = [];
  awayScorers: (number | null)[] = [];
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
        if (this.rounds.length > 0 && !this.rounds.includes(this.selectedRound)) {
          this.selectedRound = this.rounds[0];
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Greška pri učitavanju utakmica.';
        this.isLoading = false;
      },
    });
  }

  get filteredMatches(): Match[] {
    return this.matches.filter((m) => m.round === Number(this.selectedRound));
  }

  get currentRoundIndex(): number {
    return this.rounds.indexOf(Number(this.selectedRound));
  }

  prevRound(): void {
    const idx = this.currentRoundIndex;
    if (idx > 0) {
      this.selectedRound = this.rounds[idx - 1];
    }
  }

  nextRound(): void {
    const idx = this.currentRoundIndex;
    if (idx >= 0 && idx < this.rounds.length - 1) {
      this.selectedRound = this.rounds[idx + 1];
    }
  }

  startEdit(match: Match): void {
    this.editingMatchId = match.id;
    this.editHomeGoals = match.homeGoals ?? 0;
    this.editAwayGoals = match.awayGoals ?? 0;
    this.homeScorers = [];
    this.awayScorers = [];
    this.playerService.getAll(match.homeTeamId).subscribe((p) => (this.homePlayers = p));
    this.playerService.getAll(match.awayTeamId).subscribe((p) => (this.awayPlayers = p));
  }

  get homeGoalSlots(): number[] {
    return Array.from({ length: Math.max(0, this.editHomeGoals || 0) }, (_, i) => i);
  }

  get awayGoalSlots(): number[] {
    return Array.from({ length: Math.max(0, this.editAwayGoals || 0) }, (_, i) => i);
  }

  cancelEdit(): void {
    this.editingMatchId = null;
  }

  saveScore(match: Match): void {
    this.isSaving = true;
    const scorerIds = [...this.homeScorers, ...this.awayScorers].filter((id): id is number => !!id);
    this.matchService
      .update(match.id, {
        homeGoals: this.editHomeGoals,
        awayGoals: this.editAwayGoals,
        status: 'played',
        scorerIds,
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
