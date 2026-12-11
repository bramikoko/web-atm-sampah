export type Role = "superadmin" | "admin" | "user";

export const ROLE_LABELS: Record<Role, string> = {
  superadmin: "Super Admin",
  admin: "Admin",
  user: "User",
};

export type TxType = "setor" | "tarik_qr" | "tukar_reward";

export interface Transaction {
  id: string;
  type: TxType;
  label: string;
  amount: number;
  points: number;
  date: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  role: Role;
  active: boolean;
  balance: number;
  points: number;
  transactions: Transaction[];
  redeemed: string[];
}

export interface Post {
  id: string;
  author: string;
  body: string;
  date: string;
  likes: number;
  likedByMe: boolean;
}

export interface AtmLocation {
  id: string;
  code: string;
  name: string;
  area: string;
  hours: string;
  lat: number;
  lng: number;
  facilities: string[];
  active: boolean;
}
