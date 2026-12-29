import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TeamService } from '../../services/team.service';
import { Team } from '../../models/models';
import { TeamBadgeComponent } from '../../components/team-badge/team-badge.component';

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, TeamBadgeComponent],
  templateUrl: './team-detail.component.html',
  styleUrl: './team-detail.component.css',
})
export class TeamDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private teamService = inject(TeamService);

  team: Team | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'Neispravan ID tima.';
      this.isLoading = false;
      return;
    }

    this.teamService.getById(id).subscribe({
      next: (data) => {
        this.team = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Greška pri učitavanju detalja tima.';
        this.isLoading = false;
      },
    });
  }
}