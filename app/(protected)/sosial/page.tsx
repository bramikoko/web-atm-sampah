"use client";

import { useMemo, useState, type FormEvent } from "react";
import { IconHeart } from "@tabler/icons-react";
import { savePosts } from "@/lib/store";
import { useCurrentUser, usePosts } from "@/lib/hooks";
import { buildLeaderboard, formatDateID } from "@/lib/leaderboard";
import type { Post } from "@/lib/types";

export default function SosialPage() {
  const user = useCurrentUser();
  const rawPosts = usePosts();
  const posts = useMemo(
    () => [...rawPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date)),
    [rawPosts]
  );
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const leaders = useMemo(() => (user ? buildLeaderboard(user) : []), [user]);

  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  function persist(next: Post[]) {
    savePosts([...next].sort((a, b) => +new Date(b.date) - +new Date(a.date)));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const body = draft.trim();
    if (!body) {
      setError("Tulisan tidak boleh kosong");
      return;
    }
    persist([
      {
        id: "post-" + Date.now().toString(36),
        author: user!.name,
        body,
        date: new Date().toISOString(),
        likes: 0,
        likedByMe: false,
      },
      ...posts,
    ]);
    setDraft("");
  }

  function toggleLike(post: Post) {
    persist(
      posts.map((p) =>
        p.id === post.id
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? Math.max(0, p.likes - 1) : p.likes + 1,
            }
          : p
      )
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Sosial</h1>
        <p className="font-mono text-[11px] text-muted">{posts.length} posting</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-4">
          {/* Composer */}
          <form onSubmit={onSubmit} className="card p-5" noValidate>
            <label htmlFor="post-body" className="text-[12px] text-secondary">
              Tulis posting
            </label>
            <textarea
              id="post-body"
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, 280))}
              rows={3}
              maxLength={280}
              placeholder="Contoh: setor plastik 3 kg di Kayutangi hari ini"
              className="mt-2 w-full resize-none rounded-[8px] border border-border bg-surface px-3 py-2 text-[13px] outline-none focus:border-accent"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-muted">{draft.length}/280</span>
              <button type="submit" className="btn-primary h-9">
                Kirim
              </button>
            </div>
            {error && <p role="alert" className="mt-2 text-[12px] text-red-600 dark:text-red-400">{error}</p>}
          </form>

          {/* Feed */}
          {posts.length === 0 ? (
            <p className="card px-5 py-6 text-[13px] text-secondary">Belum ada posting.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {posts.map((post) => (
                <li key={post.id} className="card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-raised text-[11px] font-medium text-secondary">
                        {post.author
                          .trim()
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((w) => w[0]?.toUpperCase() ?? "")
                          .join("")}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium">{post.author}</p>
                        <p className="font-mono text-[10px] text-muted">{formatDateID(post.date)}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLike(post)}
                      aria-pressed={post.likedByMe}
                      aria-label={post.likedByMe ? "Batalkan suka" : "Sukai posting"}
                      className={`flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] px-2 text-[12px] transition-colors duration-150 ${
                        post.likedByMe
                          ? "bg-accent-soft text-accent"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <IconHeart size={14} stroke={1.5} fill={post.likedByMe ? "currentColor" : "none"} />
                      {post.likes}
                    </button>
                  </div>
                  <p className="mt-3 text-[13px] leading-6 text-foreground">{post.body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Leaderboard */}
        <aside className="card h-fit p-5">
          <h2 className="text-[13px] font-medium">Peringkat warga</h2>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">poin minggu ini</p>
          <ol className="mt-3 divide-y divide-border">
            {leaders.map((e, i) => (
              <li key={e.name + i} className="flex items-center justify-between gap-3 py-2.5">
                <span className="min-w-0 truncate text-[12px]">
                  <span className="mr-2 font-mono text-[10px] text-muted">{i + 1}</span>
                  <span className={e.isMe ? "text-foreground" : "text-secondary"}>
                    {e.name}
                    {e.isMe ? " (kamu)" : ""}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[11px] text-signal">{e.points}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
