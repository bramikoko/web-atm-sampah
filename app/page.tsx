import Link from "next/link";
import {
  IconArrowRight,
  IconGift,
  IconHistory,
  IconMapPin,
  IconQrcode,
  IconRecycle,
  IconTrash,
  IconUsers,
  IconWallet,
} from "@tabler/icons-react";
import PublicNavbar from "@/components/PublicNavbar";
import AtmCard from "@/components/AtmCard";
import { ATM_LOCATIONS } from "@/lib/locations";

const STEPS = [
  {
    icon: IconTrash,
    title: "Pilah dan bawa sampah",
    body: "Pisahkan plastik, kertas, logam, kaca, dan organik di rumah, lalu bawa ke titik ATM Sampah.",
  },
  {
    icon: IconRecycle,
    title: "Setor, saldo tercatat",
    body: "Sampah ditimbang di mesin. Saldo rupiah dan poin langsung masuk ke akun Anda.",
  },
  {
    icon: IconQrcode,
    title: "Tarik tunai lewat QR",
    body: "Buka halaman QR, pindai mesin, dan tarik saldo dalam kelipatan Rp1.000.",
  },
];

const FEATURES = [
  { icon: IconWallet, title: "Keuangan", body: "Catat setoran sampah dan lihat saldo berjalan." },
  { icon: IconQrcode, title: "Tarik via QR", body: "Tarik saldo di mesin ATM Sampah dengan kode QR." },
  { icon: IconHistory, title: "Riwayat", body: "Semua setoran, tarikan, dan penukaran tersimpan." },
  { icon: IconMapPin, title: "Peta titik", body: "Enam titik layanan dengan jam dan fasilitasnya." },
  { icon: IconUsers, title: "Sosial", body: "Bagikan tips memilah dan lihat peringkat warga." },
  { icon: IconGift, title: "Reward", body: "Tukar poin dengan pulsa, voucher, dan sembako." },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero: asymmetric split */}
        <section className="mx-auto w-full max-w-6xl px-6 pt-16 pb-12 sm:pt-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
            <div>
              <p className="font-mono text-[11px] tracking-[0.04em] text-muted">
                Bank sampah digital warga Banjarmasin
              </p>
              <h1 className="mt-5 text-[40px] font-medium leading-[1.06] tracking-[-0.025em] text-foreground sm:text-[56px]">
                Sampah dipilah jadi saldo, poin, dan tunai.
              </h1>
              <p className="mt-5 max-w-[34rem] text-[15px] leading-7 text-secondary">
                Setor sampah ke ATM Sampah di enam titik kota. Saldo masuk saat sampah
                ditimbang, poin bertambah, dan tunai bisa ditarik lewat QR.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/register" className="btn-primary h-11 px-5">
                  Daftar sekarang
                </Link>
                <Link href="/login" className="btn-secondary h-11 px-5">
                  Masuk
                </Link>
              </div>

              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-5">
                {[
                  { k: "6", v: "titik layanan" },
                  { k: "5", v: "jenis sampah" },
                  { k: "07.00", v: "buka tiap hari" },
                ].map((s) => (
                  <div key={s.v}>
                    <dt className="font-mono text-[17px] text-foreground">{s.k}</dt>
                    <dd className="mt-0.5 text-[11px] leading-4 text-muted">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="w-full max-w-[26rem] justify-self-center md:justify-self-end">
              <AtmCard name="Pengguna Demo" balance="Rp75.000" />
              <div className="mt-4 flex items-center justify-between rounded-[10px] border border-border bg-surface px-4 py-3">
                <div>
                  <p className="text-[13px] text-foreground">Poin terkumpul</p>
                  <p className="font-mono text-[11px] text-muted">ditukar mulai 100 poin</p>
                </div>
                <p className="font-mono text-[20px] text-signal">320</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[22px] font-medium tracking-[-0.02em]">Cara kerja</h2>
              <p className="font-mono text-[11px] text-muted">tiga langkah, tanpa aplikasi tambahan</p>
            </div>
            <ol className="mt-8 divide-y divide-border border-y border-border">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid gap-4 py-6 sm:grid-cols-[48px_1fr_1.4fr] sm:items-start">
                  <span className="font-mono text-[12px] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex items-center gap-2.5 text-[15px] font-medium">
                    <s.icon size={18} stroke={1.5} className="text-muted" />
                    {s.title}
                  </h3>
                  <p className="max-w-[36rem] text-[14px] leading-6 text-secondary">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Fitur */}
        <section id="fitur" className="border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
            <h2 className="text-[22px] font-medium tracking-[-0.02em]">Yang ada di dalam akun</h2>
            <div className="mt-8 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <Link
                  key={f.title}
                  href="/login"
                  className="group border-b border-r border-border bg-surface p-6 transition-colors duration-150 hover:bg-surface-raised"
                >
                  <f.icon size={18} stroke={1.5} className="text-muted" />
                  <h3 className="mt-4 flex items-center gap-1.5 text-[15px] font-medium">
                    {f.title}
                    <IconArrowRight
                      size={15}
                      stroke={1.5}
                      className="text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-5 text-secondary">{f.body}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Lokasi */}
        <section id="lokasi" className="border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[22px] font-medium tracking-[-0.02em]">Titik layanan</h2>
              <Link href="/peta" className="text-[13px] text-secondary hover:text-foreground">
                Buka peta
              </Link>
            </div>

            <div className="mt-8 overflow-hidden rounded-[14px] border border-border">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border bg-surface-raised text-muted">
                    <th className="px-5 py-3 font-normal">Titik</th>
                    <th className="hidden px-5 py-3 font-normal sm:table-cell">Area</th>
                    <th className="hidden px-5 py-3 font-normal md:table-cell">Jam</th>
                    <th className="px-5 py-3 font-normal">Kode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-surface">
                  {ATM_LOCATIONS.map((loc) => (
                    <tr key={loc.id}>
                      <td className="px-5 py-3.5 font-medium text-foreground">{loc.name}</td>
                      <td className="hidden px-5 py-3.5 text-secondary sm:table-cell">{loc.area}</td>
                      <td className="hidden px-5 py-3.5 text-secondary md:table-cell">{loc.hours}</td>
                      <td className="px-5 py-3.5 font-mono text-[11px] text-muted">{loc.code}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[24px] font-medium tracking-[-0.02em]">Mulai dari sampah dapur minggu ini</h2>
              <p className="mt-2 max-w-xl text-[14px] leading-6 text-secondary">
                Daftar gratis. Setoran pertama Anda langsung menambah saldo dan poin.
              </p>
            </div>
            <Link href="/register" className="btn-primary h-11 px-5">
              Daftar sekarang
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-accent text-white">
                <IconRecycle size={16} stroke={1.75} />
              </span>
              <span className="text-[14px] font-medium">ATM Sampah Banjarmasin</span>
            </div>
            <p className="mt-3 max-w-sm text-[13px] leading-5 text-muted">
              Sampah terpilah jadi saldo, poin, dan tunai untuk warga kota.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-secondary" aria-label="Tautan footer">
            <a href="#cara-kerja" className="hover:text-foreground">Cara kerja</a>
            <a href="#fitur" className="hover:text-foreground">Fitur</a>
            <a href="#lokasi" className="hover:text-foreground">Lokasi</a>
            <Link href="/login" className="hover:text-foreground">Masuk</Link>
            <Link href="/register" className="hover:text-foreground">Daftar</Link>
          </nav>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <p className="font-mono text-[11px] text-muted">© 2026 ATM Sampah Banjarmasin</p>
            <p className="font-mono text-[11px] text-muted">mode demo lokal</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
