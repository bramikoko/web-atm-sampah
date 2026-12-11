"use client";

import { useState } from "react";
import { IconMinus, IconPlus, IconTrash } from "@tabler/icons-react";
import { adjustRewardStock, formatRupiah, savePosts, setLocationActive } from "@/lib/store";
import { useCurrentUser, useLocations, usePosts, useRewards, useUsers } from "@/lib/hooks";
import { formatDateID } from "@/lib/leaderboard";
import { ROLE_LABELS } from "@/lib/types";

export default function AdminPage() {
  const user = useCurrentUser();
  const allUsers = useUsers();
  const locations = useLocations();
  const rewards = useRewards();
  const rawPosts = usePosts();
  const posts = [...rawPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date));
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  const stats = [
    { label: "Pengguna", value: allUsers.length },
    { label: "Posting", value: posts.length },
    { label: "Reward tersedia", value: rewards.filter((r) => r.stock > 0).length },
    { label: "Lokasi aktif", value: locations.filter((l) => l.active).length },
  ];

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Panel admin</h1>
        <p className="font-mono text-[11px] text-muted">{ROLE_LABELS[user.role]}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface px-5 py-4">
            <dt className="text-[11px] text-muted">{s.label}</dt>
            <dd className="mt-1 font-mono text-[20px] leading-none">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 card">
        <div className="px-6 pt-5">
          <h2 className="text-[14px] font-medium">Lokasi ATM</h2>
          <p className="mt-0.5 text-[11px] text-muted">
            Berlaku di halaman Peta dan QR aplikasi. Landing publik tetap statis.
          </p>
        </div>
        <ul className="mt-3 divide-y divide-border">
          {locations.map((loc) => (
            <li key={loc.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-3">
              <div className="min-w-0">
                <p className="truncate text-[13px]">
                  {loc.name}{" "}
                  <span className="font-mono text-[10px] text-muted">{loc.code}</span>
                </p>
                <p className="truncate text-[11px] text-muted">
                  {loc.area} · {loc.hours}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                    loc.active ? "text-accent" : "text-muted"
                  }`}
                >
                  {loc.active ? "aktif" : "nonaktif"}
                </span>
                <button
                  type="button"
                  onClick={() => setLocationActive(loc.id, !loc.active)}
                  className="btn-secondary h-8 text-[12px]"
                >
                  {loc.active ? "Nonaktifkan" : "Aktifkan"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 card">
        <div className="px-6 pt-5">
          <h2 className="text-[14px] font-medium">Stok reward</h2>
        </div>
        <ul className="mt-3 divide-y divide-border">
          {rewards.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-3 px-6 py-3">
              <div className="min-w-0">
                <p className="truncate text-[13px]">{r.name}</p>
                <p className="font-mono text-[10px] text-muted">
                  {r.cost} poin · setara {formatRupiah(r.cost * 100)}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => adjustRewardStock(r.id, -1)}
                  aria-label={`Kurangi stok ${r.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-border text-secondary hover:bg-surface-raised"
                >
                  <IconMinus size={14} stroke={1.5} />
                </button>
                <span className="w-8 text-center font-mono text-[12px]">{r.stock}</span>
                <button
                  type="button"
                  onClick={() => adjustRewardStock(r.id, 1)}
                  aria-label={`Tambah stok ${r.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-border text-secondary hover:bg-surface-raised"
                >
                  <IconPlus size={14} stroke={1.5} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 card">
        <div className="px-6 pt-5">
          <h2 className="text-[14px] font-medium">Moderasi sosial</h2>
        </div>
        {posts.length === 0 ? (
          <p className="px-6 py-5 text-[12px] text-secondary">Belum ada posting.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border">
            {posts.map((post) => (
              <li key={post.id} className="px-6 py-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px]">
                      <span className="font-medium">{post.author}</span>{" "}
                      <span className="font-mono text-[10px] text-muted">
                        {formatDateID(post.date)} · {post.likes} suka
                      </span>
                    </p>
                    <p className="mt-1 text-[12px] leading-5 text-secondary">{post.body}</p>
                  </div>
                  {confirmDeleteId === post.id ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-secondary">Hapus?</span>
                      <button
                        type="button"
                        onClick={() => {
                          savePosts(posts.filter((p) => p.id !== post.id));
                          setConfirmDeleteId(null);
                        }}
                        className="h-8 rounded-[6px] bg-red-600 px-3 text-[12px] font-medium text-white hover:bg-red-700"
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="btn-secondary h-8 text-[12px]"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(post.id)}
                      aria-label="Hapus posting"
                      className="flex h-8 items-center gap-1.5 rounded-[6px] border border-border px-2.5 text-[12px] text-secondary hover:bg-surface-raised"
                    >
                      <IconTrash size={14} stroke={1.5} />
                      Hapus
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
