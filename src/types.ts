export type Difficulty = "easy" | "medium" | "hard";
export type Role =
  | "civilian"
  | "imposter"
  | "mrwhite"
  | "jester"
  | "seer" // Tiên tri Ánh Sáng (phe dân)
  | "seerDark" // Tiên tri Bóng Tối (phe imposter)
  | "leader";
export type RoleCounts = {
  leader: number;
  mrwhite: number;
  jester: number;
  seer: number;
  seerDark: number;
};
export type Winner = "civilian" | "imposter" | "mrwhite" | "jester";
export type Pair = {
  id: string;
  a: string;
  b: string;
  topic: string;
  difficulty: Difficulty;
  source: "builtin" | "custom";
  aliasesA?: string[];
  aliasesB?: string[];
};
export type Settings = {
  imposters: number;
  topics: string[];
  difficulty: Difficulty | "mixed";
  source: "builtin" | "custom" | "both";
  describeSeconds: number;
  discussSeconds: number;
  timers: boolean;
  lastGuess: boolean;
  reduceRepeat: boolean;
  sound: boolean;
  /** Không công bố vai và phe của người bị loại cho tới hết ván. */
  hideRoles: boolean;
  mode: "classic" | "extended";
  roles: RoleCounts;
};
export type Player = {
  id: string;
  name: string;
  imposter: boolean;
  alive: boolean;
  role?: Role;
  knows?: string[];
};
export type VoteEvent = {
  round: number;
  runoff: boolean;
  counts: Record<string, number>;
  tied: string[];
  eliminated?: string;
  role?: boolean;
};
export type Stage =
  | "reveal"
  | "describe"
  | "discuss"
  | "vote"
  | "voteResult"
  | "eliminated"
  | "guess"
  | "guessReview"
  | "ended";
export type Timer = {
  deadline: number | null;
  remaining: number;
  paused: boolean;
};
export type Game = {
  id: string;
  rev: number;
  stage: Stage;
  players: Player[];
  pair: Pair;
  swapped: boolean;
  settings: Settings;
  cursor: number;
  round: number;
  starter: number;
  order: string[];
  ballots: Record<string, string>;
  candidates: string[];
  runoff: boolean;
  events: VoteEvent[];
  eliminated?: string;
  guess?: string;
  guesser?: "imposter" | "mrwhite";
  winner?: Winner;
  reason?: string;
  timer: Timer;
  createdAt: number;
};
export type Store = {
  version: 1;
  names: string[];
  groups: { id: string; name: string; names: string[] }[];
  settings: Settings;
  custom: Pair[];
  game: Game | null;
  history: Game[];
  used: string[];
  roles: Record<string, number>;
  ratings: Record<string, string>;
  notice?: string;
};
export const defaults: Settings = {
  imposters: 1,
  topics: [],
  difficulty: "easy",
  source: "builtin",
  describeSeconds: 20,
  discussSeconds: 90,
  timers: true,
  lastGuess: false,
  reduceRepeat: true,
  sound: true,
  hideRoles: false,
  mode: "classic",
  roles: { leader: 0, mrwhite: 0, jester: 0, seer: 0, seerDark: 0 },
};
export const norm = (s: string) =>
  s.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("vi");
export const clean = (s: string) => s.trim().replace(/\s+/g, " ");
