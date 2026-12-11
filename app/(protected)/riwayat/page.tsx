"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrowDownLeft, IconArrowUpRight, IconGift } from "@tabler/icons-react";
import { formatRupiah } from "@/lib/store";
import { useCurrentUser } from "@/lib/hooks";
import { formatDateID } from "@/lib/leaderboard";
import type { TxType } from "@/lib/types";

type Filter = "semua" | TxType;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "setor", label: "Setor" },
  { key: "tarik_qr", label: "Tarik" },
  { key: "tukar_reward", label: "Reward" },
];

export default function RiwayatPage() {
  const user = useCurrentUser();
  const [filter, setFilter] = useState<Filter>("semua");

  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  const transactions = [...user.transactions]
    .filter((t) => filter === "semua" || t.type === filter)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Riwayat</h1>
        <p className="font-mono text-[11px] text-muted">{user.transactions.length} transaksi</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-1" role="group" aria-label="Filter riwayat">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={`h-8 rounded-[6px] px-3 text-[12px] transition-colors duration-150 ${
              filter === f.key
                ? "bg-surface-raised text-foreground"
                : "text-secondary hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-[14px] border border-border bg-surface">
        {transactions.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[13px] text-foreground">Belum ada transaksi</p>
            <p className="mt-1 text-[12px] text-muted">
              {filter === "semua"
                ? "Transaksi muncul setelah Anda menyetor sampah."
                : "Tidak ada transaksi untuk filter ini."}
            </p>
            <Link href="/keuangan" className="btn-primary mt-5 h-9">
              Catat setoran
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {transactions.map((t) => (
              <li key={t.id} className="flex items-center gap-3 px-5 py-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] bg-surface-raised">
                  {t.type === "setor" ? (
                    <IconArrowDownLeft size={16} stroke={1.5} className="text-accent" />
                  ) : t.type === "tarik_qr" ? (
                    <IconArrowUpRight size={16} stroke={1.5} className="text-muted" />
                  ) : (
                    <IconGift size={16} stroke={1.5} className="text-signal" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] text-foreground">{t.label}</p>
                  <p className="font-mono text-[10px] text-muted">
                    {formatDateID(t.date)} ·{" "}
                    {t.type === "setor" ? "setor" : t.type === "tarik_qr" ? "tarik" : "reward"}
                  </p>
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
      </div>
    </div>
  );
}
