"use client";

import Link from "next/link";
import { useState } from "react";
import { IconMenu2, IconRecycle, IconX } from "@tabler/icons-react";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#fitur", label: "Fitur" },
  { href: "#lokasi", label: "Lokasi" },
];

export default function PublicNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-accent text-white">
            <IconRecycle size={18} stroke={1.75} />
          </span>
          <span className="text-[15px] font-medium tracking-[-0.01em]">ATM Sampah</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-secondary transition-colors duration-150 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden h-9 items-center px-2 text-[13px] text-secondary transition-colors hover:text-foreground sm:flex"
          >
            Masuk
          </Link>
          <Link href="/register" className="btn-primary">
            Daftar
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-[8px] text-secondary hover:bg-surface-raised hover:text-foreground md:hidden"
          >
            {open ? <IconX size={18} stroke={1.5} /> : <IconMenu2 size={18} stroke={1.5} />}
          </button>
        </div>

        {open && (
          <div className="absolute inset-x-0 top-16 border-b border-border bg-background p-4 md:hidden">
            <nav className="flex flex-col">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-10 items-center text-sm text-secondary hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
