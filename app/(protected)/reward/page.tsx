"use client";

import { useState } from "react";
import { IconGift } from "@tabler/icons-react";
import { adjustRewardStock, formatRupiah, newTxId, updateUser } from "@/lib/store";
import { useCurrentUser, useRewards } from "@/lib/hooks";
import { formatDateID } from "@/lib/leaderboard";
import type { Reward } from "@/lib/rewards";

export default function RewardPage() {
  const user = useCurrentUser();
  const rewards = useRewards();
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [success, setSuccess] = useState("");

  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  function redeem(reward: Reward) {
    if (!user) return;
    if (reward.stock <= 0 || user.points < reward.cost) return;
    updateUser(user.email, {
      points: user.points - reward.cost,
      redeemed: [...user.redeemed, reward.id],
      transactions: [
        ...user.transactions,
        {
          id: newTxId(),
          type: "tukar_reward",
          label: reward.name,
          amount: 0,
          points: -reward.cost,
          date: new Date().toISOString(),
        },
      ],
    });
    adjustRewardStock(reward.id, -1);
    setConfirmId(null);
    setSuccess(`${reward.name} ditukar, ${reward.cost} poin terpakai`);
  }

  const myRewards: { reward: Reward; date?: string }[] = [];
  for (const id of user.redeemed) {
    const reward = rewards.find((r) => r.id === id);
    if (!reward) continue;
    const tx = [...user.transactions]
      .filter((t) => t.type === "tukar_reward" && t.label === reward.name)
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))[0];
    myRewards.push({ reward, date: tx?.date });
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Reward</h1>
        <p className="font-mono text-[11px] text-signal">{user.points} poin</p>
      </div>

      {success && (
        <p role="status" className="mt-4 text-[12px] text-accent">
          {success}
        </p>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => {
          const lack = reward.cost - user.points;
          const outOfStock = reward.stock <= 0;
          const disabled = lack > 0 || outOfStock;
          const confirming = confirmId === reward.id;

          return (
            <article key={reward.id} className="card flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <IconGift size={18} stroke={1.5} className="text-muted" />
                <span className="font-mono text-[11px] text-signal">{reward.cost} poin</span>
              </div>
              <h2 className="mt-3 text-[14px] font-medium">{reward.name}</h2>
              <p className="mt-1 flex-1 text-[12px] leading-5 text-secondary">{reward.desc}</p>
              <p className="mt-3 border-t border-border pt-2 font-mono text-[10px] text-muted">
                stok {reward.stock} · setara {formatRupiah(reward.cost * 100)}
              </p>

              {confirming ? (
                <div className="mt-3">
                  <p className="text-[12px] text-foreground">Yakin tukar?</p>
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => redeem(reward)} className="btn-primary h-8 flex-1 justify-center text-[12px]">
                      Ya
                    </button>
                    <button type="button" onClick={() => setConfirmId(null)} className="btn-secondary h-8 flex-1 justify-center text-[12px]">
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setConfirmId(reward.id)}
                  className="btn-primary mt-3 h-8 justify-center text-[12px] disabled:cursor-not-allowed disabled:bg-surface-raised disabled:text-muted"
                >
                  Tukar
                </button>
              )}

              {outOfStock ? (
                <p className="mt-2 text-[11px] text-muted">Stok habis</p>
              ) : lack > 0 ? (
                <p className="mt-2 text-[11px] text-muted">Poin kurang {lack}</p>
              ) : null}
            </article>
          );
        })}
      </div>

      <section className="mt-6">
        <h2 className="text-[14px] font-medium">Reward saya</h2>
        {myRewards.length === 0 ? (
          <p className="mt-2 text-[12px] text-secondary">
            Belum ada reward ditukar. Kumpulkan poin dari setoran sampah.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {myRewards.map(({ reward, date }, i) => (
              <li key={reward.id + i} className="flex items-center justify-between gap-3 py-2.5">
                <span className="inline-flex min-w-0 items-center gap-2 text-[12px]">
                  <IconGift size={14} stroke={1.5} className="shrink-0 text-muted" />
                  <span className="truncate">{reward.name}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] text-muted">
                  {date ? formatDateID(date) : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
