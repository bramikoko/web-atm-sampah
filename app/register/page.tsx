"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconRecycle } from "@tabler/icons-react";
import { createUser, findUser, setSession } from "@/lib/store";
import ThemeToggle from "@/components/ThemeToggle";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const n = name.trim();
    const em = email.trim();
    const ph = phone.trim();

    if (!n || !em || !ph || !password || !confirm) {
      setError("Semua kolom wajib diisi");
      return;
    }
    if (!em.includes("@")) {
      setError("Email tidak valid");
      return;
    }
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter");
      return;
    }
    if (password !== confirm) {
      setError("Konfirmasi kata sandi tidak cocok");
      return;
    }
    if (findUser(em)) {
      setError("Email sudah terdaftar, silakan masuk");
      return;
    }

    createUser({
      name: n,
      email: em,
      phone: ph,
      address: "",
      password,
      role: "user",
      active: true,
      balance: 0,
      points: 0,
      transactions: [],
      redeemed: [],
    });
    setSession(em);
    router.push("/dashboard");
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
        <h1 className="text-[24px] font-medium tracking-[-0.02em]">Daftar akun</h1>
        <p className="mt-1 text-[13px] text-secondary">
          Satu akun untuk setor sampah, poin, dan tarik tunai.
        </p>

        <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-4" noValidate>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">Nama</span>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={inputCls} required />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={inputCls} required />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">No. HP</span>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={inputCls} required />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">Kata sandi</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" className={inputCls} required />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-secondary">Ulangi kata sandi</span>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" className={inputCls} required />
          </label>

          {error && (
            <p role="alert" className="text-[12px] text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary mt-1 justify-center">
            Daftar
          </button>
        </form>

        <p className="mt-5 text-[12px] text-secondary">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-foreground underline underline-offset-4">
            Masuk
          </Link>
        </p>
      </div>
    </main>
  );
}
