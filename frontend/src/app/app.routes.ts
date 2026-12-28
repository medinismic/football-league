import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { StandingsComponent } from './pages/standings/standings.component';

export const routes: Routes = [
  { path: '', component: StandingsComponent },
  { path: 'standings', component: StandingsComponent },
  { path: 'login', component: LoginComponent },
];