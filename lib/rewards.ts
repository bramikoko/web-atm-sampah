export interface Reward {
  id: string;
  name: string;
  cost: number;
  stock: number;
  desc: string;
}

export const REWARDS: Reward[] = [
  {
    id: "pulsa-10k",
    name: "Pulsa Rp10.000",
    cost: 100,
    stock: 30,
    desc: "Pulsa reguler Rp10.000 untuk semua operator.",
  },
  {
    id: "voucher-belanja",
    name: "Voucher Belanja Rp25.000",
    cost: 250,
    stock: 20,
    desc: "Voucher belanja senilai Rp25.000 di mitra ATM Sampah.",
  },
  {
    id: "sembako",
    name: "Paket Sembako",
    cost: 500,
    stock: 10,
    desc: "Paket sembako berisi kebutuhan pokok rumah tangga.",
  },
  {
    id: "tiket-bus",
    name: "Tiket Bus Kota",
    cost: 300,
    stock: 25,
    desc: "Satu kali perjalanan bus kota dalam kota Banjarmasin.",
  },
  {
    id: "plant-kit",
    name: "Kit Tanaman Herbal",
    cost: 450,
    stock: 15,
    desc: "Bibit dan media tanam untuk tanaman herbal rumahan.",
  },
  {
    id: "tumbler",
    name: "Tumbler ATM Sampah",
    cost: 800,
    stock: 8,
    desc: "Tumbler resmi ATM Sampah, ramah lingkungan dan tahan lama.",
  },
];
