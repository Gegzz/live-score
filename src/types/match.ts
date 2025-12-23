export interface Team {
  id: number;
  name: string;
  slug: string;
  gender: string;
  subTeams: unknown[];
}

export interface Score {
  current: number;
  period1: number;
  normaltime: number;
}

export interface Status {
  code: number;
  type: 'inprogress' | 'notstarted' | 'finished' | 'canceled';
}

export interface Round {
  round: number;
}

export interface Match {
  id: string;
  name: string;
  competitionId: string;
  competition: string;
  countryId: string;
  country: string;
  timestamp: number;
  date: string;
  time: string;
  status: Status;
  round: Round;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: Score;
  awayScore: Score;
  liveStatus: string;
}

export type FilterType = 'all' | 'result' | 'live' | 'upcoming';

export interface FilterCounts {
  all: number;
  result: number;
  live: number;
  upcoming: number;
}

