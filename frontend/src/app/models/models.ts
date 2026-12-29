export interface Team {
  id: number;
  name: string;
  shortName: string;
  city?: string;
  stadium?: string;
  foundedYear?: number;
  primaryColor?: string;
  logoUrl?: string;
  players?: Player[];
}

export interface Player {
  id: number;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  shirtNumber: number;
  goals?: number;
  nationality?: string;
  birthDate?: string;
  teamId: number;
  team?: Team;
}

export interface Match {
  id: number;
  homeTeamId: number;
  awayTeamId: number;
  matchDate: string;
  round: number;
  homeGoals: number | null;
  awayGoals: number | null;
  status: 'scheduled' | 'played';
  homeTeam?: Team;
  awayTeam?: Team;
}

export interface StandingRow {
  position: number;
  team: Team;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}