export interface LeaderboardEntry {
  name: string;
  points: number;
  isMe: boolean;
}

const FICTIONAL = [
  { name: "Siti Rahma", points: 1240 },
  { name: "Budi Santoso", points: 980 },
  { name: "Ahmad Fauzi", points: 860 },
  { name: "Dewi Lestari", points: 720 },
];

export function buildLeaderboard(me: { name: string; points: number } | null): LeaderboardEntry[] {
  const entries: LeaderboardEntry[] = FICTIONAL.map((f) => ({ ...f, isMe: false }));
  if (me) entries.push({ name: me.name, points: me.points, isMe: true });
  return entries.sort((a, b) => b.points - a.points).slice(0, 5);
}

export function formatDateID(iso: string): string {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
