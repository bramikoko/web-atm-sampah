"use client";

import Link from "next/link";
import {
  IconArrowDownLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconGift,
  IconMapPin,
  IconQrcode,
  IconTrash,
} from "@tabler/icons-react";
import AtmCard from "@/components/AtmCard";
import { formatRupiah } from "@/lib/store";
import { useActiveLocations, useCurrentUser } from "@/lib/hooks";
import { buildLeaderboard, formatDateID } from "@/lib/leaderboard";
import type { TxType } from "@/lib/types";

function TxIcon({ type }: { type: TxType }) {
  if (type === "setor") return <IconArrowDownLeft size={16} stroke={1.5} className="text-accent" />;
  if (type === "tarik_qr") return <IconArrowUpRight size={16} stroke={1.5} className="text-muted" />;
  return <IconGift size={16} stroke={1.5} className="text-signal" />;
}

export default function DashboardPage() {
  const user = useCurrentUser();
  const nearby = useActiveLocations().slice(0, 3);

  if (!user) {
    return <p className="mx-auto max-w-[1400px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  const now = new Date();
  const monthSetor = user.transactions
    .filter((t) => {
      if (t.type !== "setor") return false;
      const d = new Date(t.date);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    })
    .reduce((sum, t) => sum + t.amount, 0);

  // Komposisi setoran per jenis, dihitung dari label "{jenis} {berat} kg"
  const byKind = new Map<string, number>();
  for (const t of user.transactions) {
    if (t.type !== "setor") continue;
    const m = t.label.match(/^(.+?)\s+([\d.,]+)\s*kg$/);
    if (!m) continue;
    const kg = parseFloat(m[2].replace(",", "."));
    if (!Number.isFinite(kg)) continue;
    byKind.set(m[1], (byKind.get(m[1]) ?? 0) + kg);
  }
  const composition = [...byKind.entries()].sort((a, b) => b[1] - a[1]);
  const compositionTotal = composition.reduce((s, [, kg]) => s + kg, 0);
  const maxKg = composition[0]?.[1] ?? 0;

  const recent = [...user.transactions]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 5);

  const leaders = buildLeaderboard(user).slice(0, 3);
  const monthLabel = now.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 py-8">
      {/* Page header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Ringkasan</h1>
        <p className="font-mono text-[11px] text-muted">{monthLabel}</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        {/* Left: balance + card + composition */}
        <div className="flex flex-col gap-4">
          <section className="card p-6">
            <p className="text-[12px] text-muted">Saldo dapat ditarik</p>
            <p className="mt-1 font-mono text-[34px] leading-none tracking-[-0.02em] text-foreground">
              {formatRupiah(user.balance)}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4">
              <div>
                <dt className="text-[11px] text-muted">Setoran bulan ini</dt>
                <dd className="mt-0.5 font-mono text-[14px]">{formatRupiah(monthSetor)}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-muted">Poin</dt>
                <dd className="mt-0.5 font-mono text-[14px] text-signal">{user.points}</dd>
              </div>
            </dl>
          </section>

          <section className="card p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-[14px] font-medium">Komposisi setoran</h2>
              <p className="font-mono text-[11px] text-muted">
                {compositionTotal > 0 ? `${compositionTotal} kg` : "belum ada"}
              </p>
            </div>
            {composition.length === 0 ? (
              <p className="mt-4 text-[13px] text-secondary">
                Belum ada setoran. Mulai dari halaman keuangan.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {composition.map(([kind, kg], i) => (
                  <li key={kind} className="grid grid-cols-[5rem_1fr_3.5rem] items-center gap-3">
                    <span className="text-[12px] text-secondary">{kind}</span>
                    <span className="h-1.5 w-full overflow-hidden rounded-full bg-surface-raised">
                      <span
                        className={`block h-full rounded-full ${i === 0 ? "bg-accent" : "bg-muted/40"}`}
                        style={{ width: `${maxKg > 0 ? Math.max(6, (kg / maxKg) * 100) : 0}%` }}
                      />
                    </span>
                    <span className="text-right font-mono text-[11px] text-muted">{kg} kg</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card">
            <div className="flex items-center justify-between px-6 pt-5">
              <h2 className="text-[14px] font-medium">Aktivitas terakhir</h2>
              <Link href="/riwayat" className="flex items-center gap-1 text-[12px] text-secondary hover:text-foreground">
                Semua riwayat <IconArrowRight size={13} stroke={1.5} />
              </Link>
            </div>
            {recent.length === 0 ? (
              <p className="px-6 py-5 text-[13px] text-secondary">Belum ada transaksi.</p>
            ) : (
              <ul className="mt-2 divide-y divide-border">
                {recent.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 px-6 py-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-surface-raised">
                      <TxIcon type={t.type} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] text-foreground">{t.label}</p>
                      <p className="font-mono text-[10px] text-muted">{formatDateID(t.date)}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p
                        className={`font-mono text-[12px] ${
                          t.amount > 0 ? "text-accent" : t.amount < 0 ? "text-foreground" : "text-muted"
                        }`}
                      >
                        {t.amount === 0 ? "—" : formatRupiah(t.amount)}
                      </p>
                      {t.points !== 0 && (
                        <p className="font-mono text-[10px] text-signal">
                          {t.points > 0 ? "+" : ""}
                          {t.points} poin
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right rail */}
        <div className="flex flex-col gap-4">
          <AtmCard name={user.name} balance={formatRupiah(user.balance)} />

          <section className="card p-5">
            <h2 className="text-[13px] font-medium">Aksi cepat</h2>
            <ul className="mt-3 divide-y divide-border">
              {[
                { href: "/keuangan", label: "Catat setoran sampah", icon: IconTrash },
                { href: "/qr", label: "Tarik tunai via QR", icon: IconQrcode },
                { href: "/peta", label: "Cari titik ATM", icon: IconMapPin },
                { href: "/reward", label: "Tukar poin", icon: IconGift },
              ].map((a) => (
                <li key={a.href}>
                  <Link
                    href={a.href}
                    className="flex items-center gap-2.5 py-2.5 text-[13px] text-secondary transition-colors duration-150 hover:text-foreground"
                  >
                    <a.icon size={16} stroke={1.5} className="text-muted" />
                    {a.label}
                    <IconArrowRight size={14} stroke={1.5} className="ml-auto text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[13px] font-medium">Titik terdekat</h2>
              <Link href="/peta" className="text-[11px] text-secondary hover:text-foreground">Peta</Link>
            </div>
            {nearby.length === 0 ? (
              <p className="mt-3 text-[12px] text-secondary">Belum ada lokasi aktif.</p>
            ) : (
              <ul className="mt-2 divide-y divide-border">
                {nearby.map((loc) => (
                  <li key={loc.id} className="py-2.5">
                    <p className="text-[12px] text-foreground">{loc.name}</p>
                    <p className="font-mono text-[10px] text-muted">
                      {loc.code} · {loc.hours}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[13px] font-medium">Peringkat warga</h2>
              <Link href="/sosial" className="text-[11px] text-secondary hover:text-foreground">Sosial</Link>
            </div>
            <ol className="mt-2 divide-y divide-border">
              {leaders.map((e, i) => (
                <li key={e.name + i} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0 truncate text-[12px]">
                    <span className="mr-2 font-mono text-[10px] text-muted">{i + 1}</span>
                    {e.name}
                    {e.isMe ? <span className="text-muted"> (kamu)</span> : null}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-signal">{e.points}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
