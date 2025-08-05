export interface Match {
  date: string;
  matchNumber: number;
  round: string;
  category: string;
  court: string;
  level: string;
  color1: string;
  color2: string;
}

export interface Filters {
  date: string;
  category: string;
  level: string;
  round: string;
}

export interface FilterOptions {
  dates: string[];
  categories: string[];
  levels: string[];
  rounds: string[];
}
