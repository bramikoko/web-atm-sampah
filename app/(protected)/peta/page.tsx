"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { IconArrowRight, IconQrcode } from "@tabler/icons-react";
import { useActiveLocations } from "@/lib/hooks";

const LocationMap = dynamic(() => import("@/components/LocationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-surface-raised text-[12px] text-muted">
      Memuat peta…
    </div>
  ),
});

export default function PetaPage() {
  const locations = useActiveLocations();
  const [chosenId, setChosenId] = useState<string | null>(null);
  const effectiveId =
    chosenId && locations.some((l) => l.id === chosenId) ? chosenId : (locations[0]?.id ?? null);

  return (
    <div className="mx-auto w-full max-w-[1400px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Titik ATM Sampah</h1>
        <p className="font-mono text-[11px] text-muted">{locations.length} lokasi aktif</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Daftar */}
        <div className="order-2 lg:order-1">
          {locations.length === 0 ? (
            <p className="card px-5 py-6 text-[13px] text-secondary">Belum ada lokasi ATM aktif.</p>
          ) : (
            <ul className="overflow-hidden rounded-[14px] border border-border bg-surface">
              {locations.map((loc) => {
                const selected = effectiveId === loc.id;
                return (
                  <li key={loc.id} className="border-b border-border last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setChosenId(loc.id)}
                      aria-pressed={selected}
                      className={`w-full px-5 py-4 text-left transition-colors duration-150 ${
                        selected ? "bg-surface-raised" : "hover:bg-surface-raised"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[13px] font-medium text-foreground">{loc.name}</span>
                        <span className="shrink-0 font-mono text-[10px] text-muted">{loc.code}</span>
                      </div>
                      <p className="mt-1 text-[12px] text-secondary">
                        {loc.area} · {loc.hours}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {loc.facilities.map((f) => (
                          <span
                            key={f}
                            className="rounded-[4px] border border-border px-1.5 py-0.5 text-[10px] text-muted"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </button>
                    <div className="px-5 pb-3.5">
                      <Link
                        href={`/qr?code=${encodeURIComponent(loc.code)}`}
                        className="inline-flex items-center gap-1.5 text-[12px] text-secondary hover:text-foreground"
                      >
                        <IconQrcode size={14} stroke={1.5} />
                        Pakai kode ini
                        <IconArrowRight size={13} stroke={1.5} />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Peta */}
        <div className="order-1 h-[380px] overflow-hidden rounded-[14px] border border-border lg:order-2 lg:h-auto lg:min-h-[560px]">
          <LocationMap selectedId={effectiveId} />
        </div>
      </div>
    </div>
  );
}
