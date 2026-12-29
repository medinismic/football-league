import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { MatchService } from '../../services/match.service';
import { AuthService } from '../../services/auth.service';
import { Team } from '../../models/models';
import { TeamBadgeComponent } from '../../components/team-badge/team-badge.component';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TeamBadgeComponent],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css',
})
export class TeamsComponent implements OnInit {
  private teamService = inject(TeamService);
  private matchService = inject(MatchService);
  auth = inject(AuthService);

  teams: Team[] = [];
  leagueStarted = false;
  isLoading = true;
  errorMessage = '';

  showForm = false;
  editingId: number | null = null;
  form: Partial<Team> = {
    name: '',
    shortName: '',
    city: '',
    stadium: '',
    foundedYear: undefined,
    primaryColor: '#4be3a8',
    logoUrl: '',
  };

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.teamService.getAll().subscribe({
      next: (data) => {
        this.teams = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Greška pri učitavanju timova.';
        this.isLoading = false;
      },
    });

    this.matchService.getAll().subscribe({
      next: (matches) => {
        this.leagueStarted = matches.length > 0;
      },
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form = {
      name: '',
      shortName: '',
      city: '',
      stadium: '',
      foundedYear: undefined,
      primaryColor: '#4be3a8',
      logoUrl: '',
    };
    this.showForm = true;
    this.errorMessage = '';
  }

  openEdit(id: number): void {
    this.teamService.getById(id).subscribe({
      next: (t) => {
        this.editingId = t.id;
        this.form = {
          name: t.name,
          shortName: t.shortName,
          city: t.city || '',
          stadium: t.stadium || '',
          foundedYear: t.foundedYear,
          primaryColor: t.primaryColor || '#4be3a8',
          logoUrl: t.logoUrl || '',
        };
        this.showForm = true;
        this.errorMessage = '';
      },
      error: () => (this.errorMessage = 'Greška pri učitavanju tima.'),
    });
  }

  save(): void {
    this.errorMessage = '';
    const req = this.editingId
      ? this.teamService.update(this.editingId, this.form)
      : this.teamService.create(this.form);

    req.subscribe({
      next: () => {
        this.showForm = false;
        this.loadData();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Greška pri spremanju kluba.';
      },
    });
  }

  remove(team: Team): void {
    if (!confirm(`Obrisati klub ${team.name}?`)) return;
    this.teamService.delete(team.id).subscribe({
      next: () => this.loadData(),
      error: (err) => {
        this.errorMessage = err.error?.message || 'Greška pri brisanju kluba.';
      },
    });
  }
}
