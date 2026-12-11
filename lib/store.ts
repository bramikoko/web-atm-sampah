import type { AtmLocation, Post, Role, User } from "./types";
import { ATM_LOCATIONS } from "./locations";
import { REWARDS, type Reward } from "./rewards";

const USERS_KEY = "atmsampah.users.v1";
const SESSION_KEY = "atmsampah.session.v1";
const SOCIAL_KEY = "atmsampah.social.v1";
const LOCATIONS_KEY = "atmsampah.locations.v1";
const REWARDS_KEY = "atmsampah.rewards.v1";

export const DEMO_EMAIL = "demo@atmsampah.id";
export const DEMO_PASSWORD = "demo1234";
export const ADMIN_EMAIL = "admin@atmsampah.id";
export const ADMIN_PASSWORD = "admin1234";
export const SUPERADMIN_EMAIL = "superadmin@atmsampah.id";
export const SUPERADMIN_PASSWORD = "super1234";

export const STORE_CHANGE_EVENT = "atmsampah-change";

function notifyChange(): void {
  try {
    window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
  } catch {
    // di luar browser tidak ada yang perlu diberi tahu
  }
}

function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function buildSeedUsers(): User[] {
  return [
    {
      name: "Super Admin",
      email: SUPERADMIN_EMAIL,
      phone: "081200000001",
      address: "Banjarmasin",
      password: SUPERADMIN_PASSWORD,
      role: "superadmin",
      active: true,
      balance: 0,
      points: 0,
      transactions: [],
      redeemed: [],
    },
    {
      name: "Admin ATM Sampah",
      email: ADMIN_EMAIL,
      phone: "081200000002",
      address: "Banjarmasin",
      password: ADMIN_PASSWORD,
      role: "admin",
      active: true,
      balance: 0,
      points: 0,
      transactions: [],
      redeemed: [],
    },
    {
      name: "Pengguna Demo",
      email: DEMO_EMAIL,
      phone: "081200000000",
      address: "Banjarmasin",
      password: DEMO_PASSWORD,
      role: "user",
      active: true,
      balance: 75000,
      points: 320,
      transactions: [
        {
          id: "trx-seed-1",
          type: "setor",
          label: "Plastik 5 kg",
          amount: 10000,
          points: 50,
          date: daysAgoISO(14),
        },
        {
          id: "trx-seed-2",
          type: "setor",
          label: "Logam 2 kg",
          amount: 10000,
          points: 50,
          date: daysAgoISO(7),
        },
        {
          id: "trx-seed-3",
          type: "tarik_qr",
          label: "Tarik tunai ATM Kayutangi",
          amount: -20000,
          points: 0,
          date: daysAgoISO(3),
        },
        {
          id: "trx-seed-4",
          type: "tukar_reward",
          label: "Pulsa Rp10.000",
          amount: 0,
          points: -100,
          date: daysAgoISO(1),
        },
      ],
      redeemed: [],
    },
  ];
}

function buildSeedPosts(): Post[] {
  return [
    {
      id: "post-seed-1",
      author: "Siti Rahma",
      body: "Mulai memilah plastik dan kertas di rumah terasa mudah sejak ikut ATM Sampah. Sampah jadi saldo!",
      date: daysAgoISO(1),
      likes: 12,
      likedByMe: false,
    },
    {
      id: "post-seed-2",
      author: "Budi Santoso",
      body: "Jadwal jemput sampah minggu ini: Selasa untuk plastik dan logam, Kamis untuk kertas. Jangan lupa pisahkan ya!",
      date: daysAgoISO(2),
      likes: 8,
      likedByMe: false,
    },
    {
      id: "post-seed-3",
      author: "Ahmad Fauzi",
      body: "Logam bekas di gudang ternyata bernilai. Setor 2 kg langsung dapat saldo untuk tarik tunai via QR.",
      date: daysAgoISO(4),
      likes: 5,
      likedByMe: false,
    },
    {
      id: "post-seed-4",
      author: "Dewi Lestari",
      body: "Tips: cuci kemasan plastik sebelum disetor supaya mudah didaur ulang dan poinnya maksimal.",
      date: daysAgoISO(6),
      likes: 17,
      likedByMe: false,
    },
  ];
}

// Singleton fallback agar referensi snapshot stabil untuk useSyncExternalStore.
let seedUsersSingleton: User[] | null = null;
function seedUsersFallback(): User[] {
  if (!seedUsersSingleton) seedUsersSingleton = buildSeedUsers();
  return seedUsersSingleton;
}

let seedPostsSingleton: Post[] | null = null;
function seedPostsFallback(): Post[] {
  if (!seedPostsSingleton) seedPostsSingleton = buildSeedPosts();
  return seedPostsSingleton;
}

const locationsFallback: AtmLocation[] = ATM_LOCATIONS.map((l) => ({ ...l }));
const rewardsFallback: Reward[] = REWARDS.map((r) => ({ ...r }));

function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parseArray<T>(raw: string | null): T[] | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as unknown;
    return Array.isArray(data) ? (data as T[]) : null;
  } catch {
    return null;
  }
}

// Cache berdasarkan string mentah localStorage: referensi hasil parse stabil
// selama isi tidak berubah, sehingga aman dipakai sebagai snapshot React.
interface CacheEntry<T> {
  raw: string | null;
  value: T[];
}
let usersCache: CacheEntry<User> | null = null;
let postsCache: CacheEntry<Post> | null = null;
let locationsCache: CacheEntry<AtmLocation> | null = null;
let rewardsCache: CacheEntry<Reward> | null = null;

function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage tidak tersedia — abaikan untuk mode demo
  }
}

export function seedIfEmpty(): void {
  if (!readRaw(USERS_KEY)) {
    writeJSON(USERS_KEY, seedUsersFallback());
  }
  if (!readRaw(SOCIAL_KEY)) {
    writeJSON(SOCIAL_KEY, seedPostsFallback());
  }
  if (!readRaw(USERS_KEY) || !readRaw(SOCIAL_KEY)) notifyChange();
}

export function getUsers(): User[] {
  const raw = readRaw(USERS_KEY);
  if (usersCache && usersCache.raw === raw) return usersCache.value;
  const parsed = parseArray<User>(raw);
  const value = parsed && parsed.length > 0 ? parsed : seedUsersFallback();
  usersCache = { raw, value };
  return value;
}

export function saveUsers(users: User[]): void {
  writeJSON(USERS_KEY, users);
  notifyChange();
}

export function findUser(email: string): User | undefined {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function createUser(u: User): void {
  saveUsers([...getUsers(), u]);
}

export function updateUser(email: string, patch: Partial<User>): User {
  const users = [...getUsers()];
  const idx = users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());
  if (idx === -1) throw new Error("Pengguna tidak ditemukan");
  users[idx] = { ...users[idx], ...patch, email: users[idx].email };
  saveUsers(users);
  return users[idx];
}

export function getSession(): string | null {
  return readRaw(SESSION_KEY);
}

export function setSession(email: string | null): void {
  try {
    if (email) localStorage.setItem(SESSION_KEY, email);
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // abaikan
  }
  notifyChange();
}

export function getCurrentUser(): User | null {
  const email = getSession();
  if (!email) return null;
  return findUser(email) ?? null;
}

export function getPosts(): Post[] {
  const raw = readRaw(SOCIAL_KEY);
  if (postsCache && postsCache.raw === raw) return postsCache.value;
  const parsed = parseArray<Post>(raw);
  const value = parsed ?? seedPostsFallback();
  postsCache = { raw, value };
  return value;
}

export function savePosts(p: Post[]): void {
  writeJSON(SOCIAL_KEY, p);
  notifyChange();
}

export function homeForRole(role: Role): string {
  if (role === "superadmin") return "/superadmin";
  if (role === "admin") return "/admin";
  return "/dashboard";
}

export function getLocations(): AtmLocation[] {
  const raw = readRaw(LOCATIONS_KEY);
  if (locationsCache && locationsCache.raw === raw) return locationsCache.value;
  const parsed = parseArray<AtmLocation>(raw);
  const value = parsed && parsed.length > 0 ? parsed : locationsFallback;
  locationsCache = { raw, value };
  return value;
}
let activeLocationsCache: { source: AtmLocation[]; value: AtmLocation[] } | null = null;
export function getActiveLocations(): AtmLocation[] {
  const source = getLocations();
  if (activeLocationsCache && activeLocationsCache.source === source) return activeLocationsCache.value;
  const value = source.filter((l) => l.active);
  activeLocationsCache = { source, value };
  return value;
}


export function saveLocations(locs: AtmLocation[]): void {
  writeJSON(LOCATIONS_KEY, locs);
  notifyChange();
}

export function setLocationActive(id: string, active: boolean): AtmLocation[] {
  const locs = getLocations().map((l) =>
    l.id === id ? { ...l, active } : l
  );
  saveLocations(locs);
  return locs;
}

export function getRewards(): Reward[] {
  const raw = readRaw(REWARDS_KEY);
  if (rewardsCache && rewardsCache.raw === raw) return rewardsCache.value;
  const parsed = parseArray<Reward>(raw);
  const value = parsed && parsed.length > 0 ? parsed : rewardsFallback;
  rewardsCache = { raw, value };
  return value;
}

export function saveRewards(r: Reward[]): void {
  writeJSON(REWARDS_KEY, r);
  notifyChange();
}

export function adjustRewardStock(id: string, delta: number): Reward[] {
  const rewards = getRewards().map((r) =>
    r.id === id ? { ...r, stock: Math.max(0, r.stock + delta) } : r
  );
  saveRewards(rewards);
  return rewards;
}

export function setUserRole(email: string, role: Role): void {
  updateUser(email, { role });
}

export function setUserActive(email: string, active: boolean): void {
  updateUser(email, { active });
}

export function deleteUser(email: string): void {
  saveUsers(
    getUsers().filter((u) => u.email.toLowerCase() !== email.toLowerCase())
  );
}

export function formatRupiah(n: number): string {
  const formatted = Math.abs(n).toLocaleString("id-ID");
  return n < 0 ? `-Rp${formatted}` : `Rp${formatted}`;
}

export function newTxId(): string {
  return "trx-" + Date.now().toString(36);
}
