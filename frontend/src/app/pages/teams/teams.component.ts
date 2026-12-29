import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { Team } from '../../models/models';
import { TeamBadgeComponent } from '../../components/team-badge/team-badge.component';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, RouterLink, TeamBadgeComponent],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css',
})
export class TeamsComponent implements OnInit {
  private teamService = inject(TeamService);

  teams: Team[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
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
  }
}