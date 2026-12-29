// Stranica za prikaz svih igrača, filtriranje po timu i admin CRUD
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { TeamService } from '../../services/team.service';
import { AuthService } from '../../services/auth.service';
import { Player, Team } from '../../models/models';

@Component({
  selector: 'app-players',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './players.component.html',
})
export class PlayersComponent implements OnInit {
  private playerService = inject(PlayerService);
  private teamService = inject(TeamService);
  auth = inject(AuthService);

  players: Player[] = [];
  teams: Team[] = [];
  selectedTeamId = '';
  error = '';

  showForm = false;
  editingId: number | null = null;
  form: Partial<Player> = {
    name: '',
    position: 'MID',
    shirtNumber: 10,
    nationality: '',
    teamId: undefined,
  };

  ngOnInit() {
    this.loadTeams();
    this.loadPlayers();
  }

  loadTeams() {
    this.teamService.getAll().subscribe({
      next: (data) => (this.teams = data),
      error: () => (this.error = 'Greška pri učitavanju timova.'),
    });
  }


  loadPlayers() {
    const teamId = this.selectedTeamId ? Number(this.selectedTeamId) : undefined;
    this.playerService.getAll(teamId).subscribe({
      next: (data) => (this.players = data),
      error: () => (this.error = 'Greška pri učitavanju igrača.'),
    });
  }

//Funkcija za otvaranje prazne forme za novog igrača
  openCreate() {
    this.editingId = null;
    this.form = {
      name: '',
      position: 'MID',
      shirtNumber: 10,
      nationality: '',
      teamId: this.teams[0]?.id,
    };
    this.showForm = true;
    this.error = '';
  }

//Puni formu podacima odabranog igrača
  openEdit(id: number) {
    this.playerService.getById(id).subscribe({
      next: (p) => {
        this.editingId = p.id;
        this.form = {
          name: p.name,
          position: p.position,
          shirtNumber: p.shirtNumber,
          nationality: p.nationality || '',
          teamId: p.teamId,
        };
        this.showForm = true;
        this.error = '';
      },
      error: () => (this.error = 'Greška pri učitavanju igrača.'),
    });
  }


  save() {
    this.error = '';
    const req = this.editingId
      ? this.playerService.update(this.editingId, this.form)
      : this.playerService.create(this.form);

    req.subscribe({
      next: () => {
        this.showForm = false;
        this.loadPlayers();
      },
      error: (err) => {
        this.error = err.error?.message || 'Greška pri spremanju igrača.';
      },
    });
  }
  
  remove(player: Player) {
    if (!confirm(`Obrisati igrača ${player.name}?`)) return;
    this.playerService.delete(player.id).subscribe({
      next: () => this.loadPlayers(),
      error: () => (this.error = 'Greška pri brisanju igrača.'),
    });
  }
}