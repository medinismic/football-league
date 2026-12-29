import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StandingsService } from '../../services/standings.service';
import { MatchService } from '../../services/match.service';
import { PlayerService } from '../../services/player.service';
import { AuthService } from '../../services/auth.service';
import { Player, StandingRow } from '../../models/models';

@Component({
  selector: 'app-standings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './standings.component.html',
  styleUrl: './standings.component.css',
})
export class StandingsComponent implements OnInit {
  private standingsService = inject(StandingsService);
  private matchService = inject(MatchService);
  private playerService = inject(PlayerService);
  auth = inject(AuthService);

  standings: StandingRow[] = [];
  topScorers: Player[] = [];
  leagueStarted = false;
  winnerMessage = '';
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

    this.matchService.getAll().subscribe({
      next: (matches) => {
        this.leagueStarted = matches.length > 0;
      },
    });

    this.playerService.getAll().subscribe({
      next: (players) => {
        this.topScorers = players
          .filter((p) => (p.goals || 0) > 0)
          .sort((a, b) => (b.goals || 0) - (a.goals || 0))
          .slice(0, 10);
      },
    });
  }

  startLeague(): void {
    this.errorMessage = '';
    this.winnerMessage = '';
    this.matchService.generateSchedule().subscribe({
      next: () => this.loadStandings(),
      error: (err) => {
        this.errorMessage = err.error?.message || 'Greška pri generisanju rasporeda.';
      },
    });
  }

  finishLeague(): void {
    const winner = this.standings[0];
    const winnerText = winner
      ? `Pobjednik lige je ${winner.team.name} (${winner.points} bodova)!`
      : 'Liga je završena!';

    if (!confirm(`${winnerText}\n\nResetovati sve utakmice i započeti novu sezonu?`)) {
      return;
    }

    this.matchService.resetLeague().subscribe({
      next: () => {
        this.winnerMessage = winnerText;
        this.loadStandings();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Greška pri resetovanju lige.';
      },
    });
  }
}
