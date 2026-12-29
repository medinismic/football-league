import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { StandingsComponent } from './pages/standings/standings.component';
import { TeamsComponent } from './pages/teams/teams.component';

export const routes: Routes = [
  { path: '', component: StandingsComponent },
  { path: 'standings', component: StandingsComponent },
  { path: 'teams', component: TeamsComponent },
  { path: 'login', component: LoginComponent },
];