export interface WasteRate {
  kind: string;
  rupiahPerKg: number;
  pointsPerKg: number;
}

export const WASTE_RATES: WasteRate[] = [
  { kind: "Plastik", rupiahPerKg: 2000, pointsPerKg: 10 },
  { kind: "Kertas", rupiahPerKg: 1000, pointsPerKg: 5 },
  { kind: "Logam", rupiahPerKg: 5000, pointsPerKg: 25 },
  { kind: "Kaca", rupiahPerKg: 1500, pointsPerKg: 8 },
  { kind: "Organik", rupiahPerKg: 500, pointsPerKg: 3 },
];
