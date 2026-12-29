import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { StandingsComponent } from './pages/standings/standings.component';
import { TeamsComponent } from './pages/teams/teams.component';
import { TeamDetailComponent } from './pages/team-detail/team-detail.component';

export const routes: Routes = [
  { path: '', component: StandingsComponent },
  { path: 'standings', component: StandingsComponent },
  { path: 'teams', component: TeamsComponent },
  { path: 'teams/:id', component: TeamDetailComponent },
  { path: 'login', component: LoginComponent },
];