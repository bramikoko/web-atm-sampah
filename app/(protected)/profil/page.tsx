"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconArrowRight, IconLogout } from "@tabler/icons-react";
import { formatRupiah, setSession, updateUser } from "@/lib/store";
import { useCurrentUser } from "@/lib/hooks";
import { ROLE_LABELS, type User } from "@/lib/types";
import ThemeToggle from "@/components/ThemeToggle";

function ProfilForm({ user }: { user: User }) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [success, setSuccess] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    updateUser(user.email, {
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
    setSuccess("Profil disimpan");
  }

  function logout() {
    setSession(null);
    router.push("/");
  }

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const inputCls =
    "h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-[13px] text-foreground outline-none focus:border-accent disabled:bg-surface-raised disabled:text-muted";

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Profil</h1>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Identitas + statistik */}
        <div className="flex flex-col gap-4">
          <section className="card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[15px] font-medium text-accent">
                {initials || "?"}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium">{user.name}</p>
                <p className="truncate text-[12px] text-muted">{user.email}</p>
              </div>
            </div>

            <dl className="mt-5 border-t border-border pt-4">
              {[
                { k: "Saldo", v: formatRupiah(user.balance) },
                { k: "Poin", v: `${user.points}` },
                { k: "Transaksi", v: `${user.transactions.length}` },
                { k: "Peran", v: ROLE_LABELS[user.role] },
              ].map((row) => (
                <div key={row.k} className="flex items-baseline justify-between py-1.5">
                  <dt className="text-[12px] text-muted">{row.k}</dt>
                  <dd className="font-mono text-[12px] text-foreground">{row.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="card p-5">
            <h2 className="text-[13px] font-medium">Tampilan</h2>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-[12px] text-secondary">Tema terang atau gelap</p>
              <ThemeToggle />
            </div>
          </section>

          <section className="card p-5">
            <h2 className="text-[13px] font-medium">Pintasan</h2>
            <ul className="mt-2 divide-y divide-border">
              {[
                { href: "/peta", label: "Peta titik ATM" },
                { href: "/sosial", label: "Feed sosial" },
                { href: "/reward", label: "Katalog reward" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex items-center justify-between py-2.5 text-[13px] text-secondary transition-colors hover:text-foreground"
                  >
                    {l.label}
                    <IconArrowRight size={14} stroke={1.5} className="text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <button type="button" onClick={logout} className="btn-secondary justify-center">
            <IconLogout size={16} stroke={1.5} />
            Keluar
          </button>
        </div>

        {/* Form */}
        <section className="card h-fit p-6">
          <h2 className="text-[14px] font-medium">Data pribadi</h2>
          <form onSubmit={onSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-secondary">Nama</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} required />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-secondary">Email</span>
              <input type="email" value={user.email} className={inputCls} disabled />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-secondary">No. HP</span>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-secondary">Alamat</span>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Kelurahan, kecamatan"
                className={inputCls}
              />
            </label>

            {success && (
              <p role="status" className="text-[12px] text-accent sm:col-span-2">
                {success}
              </p>
            )}

            <div className="sm:col-span-2">
              <button type="submit" className="btn-primary">
                Simpan profil
              </button>
            </div>
          </form>

          <p className="mt-6 border-t border-border pt-4 text-[11px] leading-5 text-muted">
            Data demo disimpan di localStorage perangkat ini. Kata sandi tidak dienkripsi dan tidak
            boleh dipakai untuk akun sungguhan.
          </p>
        </section>
      </div>
    </div>
  );
}

export default function ProfilPage() {
  const user = useCurrentUser();
  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }
  return <ProfilForm key={user.email} user={user} />;
}
