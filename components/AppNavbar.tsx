"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  IconGift,
  IconHistory,
  IconHome,
  IconLogout,
  IconMapPin,
  IconQrcode,
  IconRecycle,
  IconSettings,
  IconShield,
  IconShieldCheck,
  IconUsers,
  IconWallet,
} from "@tabler/icons-react";
import { useCurrentUser } from "@/lib/hooks";
import { setSession } from "@/lib/store";
import { ROLE_LABELS } from "@/lib/types";
import ThemeToggle from "@/components/ThemeToggle";

const MAIN_LINKS = [
  { href: "/dashboard", label: "Beranda" },
  { href: "/keuangan", label: "Keuangan" },
  { href: "/qr", label: "QR" },
  { href: "/riwayat", label: "Riwayat" },
  { href: "/peta", label: "Peta" },
  { href: "/sosial", label: "Sosial" },
];

const BOTTOM_LINKS = [
  { href: "/dashboard", label: "Beranda", icon: IconHome },
  { href: "/keuangan", label: "Keuangan", icon: IconWallet },
  { href: "/qr", label: "QR", icon: IconQrcode },
  { href: "/riwayat", label: "Riwayat", icon: IconHistory },
  { href: "/profil", label: "Profil", icon: IconUsers },
];

export default function AppNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const user = useCurrentUser();

  const isStaff = user?.role === "admin" || user?.role === "superadmin";
  const isSuper = user?.role === "superadmin";

  function logout() {
    setSession(null);
    router.push("/");
  }

  function active(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <>
      <header className="sticky top-0 z-40 hidden border-b border-border bg-background/90 backdrop-blur md:block">
        <div className="mx-auto flex h-14 w-full max-w-[1400px] items-center gap-6 px-6">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-accent text-white">
              <IconRecycle size={16} stroke={1.75} />
            </span>
            <span className="text-[14px] font-medium tracking-[-0.01em]">ATM Sampah</span>
          </Link>

          <nav className="flex items-center gap-1" aria-label="Navigasi utama">
            {MAIN_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`flex h-8 items-center rounded-[6px] px-2.5 text-[13px] transition-colors duration-150 ${
                  active(l.href)
                    ? "bg-surface-raised text-foreground"
                    : "text-secondary hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/reward"
              aria-current={active("/reward") ? "page" : undefined}
              className={`flex h-8 items-center rounded-[6px] px-2.5 text-[13px] transition-colors duration-150 ${
                active("/reward") ? "bg-surface-raised text-foreground" : "text-secondary hover:text-foreground"
              }`}
            >
              Reward
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            {isStaff && (
              <Link
                href="/admin"
                aria-current={active("/admin") ? "page" : undefined}
                className={`flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] ${
                  active("/admin") ? "bg-surface-raised text-foreground" : "text-secondary hover:text-foreground"
                }`}
              >
                <IconShield size={15} stroke={1.5} />
                Admin
              </Link>
            )}
            {isSuper && (
              <Link
                href="/superadmin"
                aria-current={active("/superadmin") ? "page" : undefined}
                className={`flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] ${
                  active("/superadmin") ? "bg-surface-raised text-foreground" : "text-secondary hover:text-foreground"
                }`}
              >
                <IconShieldCheck size={15} stroke={1.5} />
                Superadmin
              </Link>
            )}

            <span className="mx-1 h-5 w-px bg-border" aria-hidden />

            <Link
              href="/profil"
              className="flex h-8 items-center gap-2 rounded-[6px] px-2 text-[13px] text-secondary hover:text-foreground"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface-raised text-[10px] font-medium text-secondary">
                {user?.name?.trim().charAt(0).toUpperCase() ?? "?"}
              </span>
              <span className="max-w-[9rem] truncate text-foreground">{user?.name ?? ""}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                {user ? ROLE_LABELS[user.role] : ""}
              </span>
            </Link>

            <Link
              href="/reward"
              aria-label="Reward"
              className="flex h-9 w-9 items-center justify-center rounded-[8px] text-secondary hover:bg-surface-raised hover:text-foreground"
            >
              <IconGift size={18} stroke={1.5} />
            </Link>
            <ThemeToggle />

            <Link
              href="/profil"
              aria-label="Profil dan pengaturan"
              className="flex h-9 w-9 items-center justify-center rounded-[8px] text-secondary hover:bg-surface-raised hover:text-foreground"
            >
              <IconSettings size={18} stroke={1.5} />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="flex h-8 items-center gap-1.5 rounded-[6px] px-2.5 text-[13px] text-secondary hover:text-foreground"
            >
              <IconLogout size={15} stroke={1.5} />
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur md:hidden">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-accent text-white">
            <IconRecycle size={16} stroke={1.75} />
          </span>
          <span className="text-[14px] font-medium">ATM Sampah</span>
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <Link
            href="/peta"
            aria-label="Peta"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] text-secondary hover:bg-surface-raised"
          >
            <IconMapPin size={18} stroke={1.5} />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            onClick={logout}
            aria-label="Keluar"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] text-secondary hover:bg-surface-raised"
          >
            <IconLogout size={18} stroke={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Navigasi utama"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-5">
          {BOTTOM_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={`flex flex-col items-center gap-1 py-2.5 text-[10px] ${
                active(l.href) ? "text-accent" : "text-muted"
              }`}
            >
              <l.icon size={20} stroke={1.6} />
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
