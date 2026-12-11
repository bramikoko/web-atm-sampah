"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconRecycle } from "@tabler/icons-react";
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  DEMO_EMAIL,
  DEMO_PASSWORD,
  SUPERADMIN_EMAIL,
  SUPERADMIN_PASSWORD,
  findUser,
  homeForRole,
  setSession,
} from "@/lib/store";
import ThemeToggle from "@/components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const user = findUser(email.trim());
    if (!user || user.password !== password) {
      setError("Email atau kata sandi salah");
      return;
    }
    if (!user.active) {
      setError("Akun Anda dinonaktifkan. Hubungi admin");
      return;
    }
    setSession(user.email);
    router.push(homeForRole(user.role));
  }

  const inputCls =
    "h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-[13px] text-foreground outline-none focus:border-accent";

  return (
    <main className="flex min-h-full flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-accent text-white">
            <IconRecycle size={18} stroke={1.75} />
          </span>
          <span className="text-[15px] font-medium">ATM Sampah</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="mx-auto w-full max-w-[26rem] flex-1 px-6 py-10">
        <h1 className="text-[24px] font-medium tracking-[-0.02em]">Masuk</h1>
        <p className="mt-1 text-[13px] text-secondary">
          Kelola saldo, poin, dan penarikan QR Anda.
        </p>

        <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-4" noValidate>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className={inputCls}
              required
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">Kata sandi</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className={inputCls}
              required
            />
          </label>

          {error && (
            <p role="alert" className="text-[12px] text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary mt-1 justify-center">
            Masuk
          </button>
        </form>

        <p className="mt-5 text-[12px] text-secondary">
          Belum punya akun?{" "}
          <Link href="/register" className="text-foreground underline underline-offset-4">
            Daftar
          </Link>
        </p>

        <div className="mt-8 rounded-[10px] border border-border bg-surface-raised p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            akun demo
          </p>
          <dl className="mt-2 space-y-1.5 text-[11px]">
            {[
              { role: "Super admin", e: SUPERADMIN_EMAIL, p: SUPERADMIN_PASSWORD },
              { role: "Admin", e: ADMIN_EMAIL, p: ADMIN_PASSWORD },
              { role: "Pengguna", e: DEMO_EMAIL, p: DEMO_PASSWORD },
            ].map((a) => (
              <div key={a.e} className="flex flex-wrap items-baseline justify-between gap-x-3">
                <dt className="text-muted">{a.role}</dt>
                <dd className="font-mono text-[10px] text-secondary">
                  {a.e} / {a.p}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mx-auto w-full max-w-[26rem] px-6 pb-8 font-mono text-[10px] text-muted">
        mode demo lokal · data tersimpan di perangkat ini
      </p>
    </main>
  );
}
