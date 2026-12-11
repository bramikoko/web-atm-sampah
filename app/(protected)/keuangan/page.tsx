"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { IconArrowRight, IconQrcode } from "@tabler/icons-react";
import { formatRupiah, newTxId, updateUser } from "@/lib/store";
import { useCurrentUser } from "@/lib/hooks";
import { WASTE_RATES } from "@/lib/rates";

export default function KeuanganPage() {
  const user = useCurrentUser();
  const [kind, setKind] = useState(WASTE_RATES[0].kind);
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const rate = useMemo(
    () => WASTE_RATES.find((r) => r.kind === kind) ?? WASTE_RATES[0],
    [kind]
  );

  const weightNum = parseFloat(weight);
  const valid = !Number.isNaN(weightNum) && weightNum > 0 && weightNum <= 100;
  const rupiah = valid ? Math.round(weightNum * rate.rupiahPerKg) : 0;
  const points = valid ? Math.round(weightNum * rate.pointsPerKg) : 0;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!user) return;
    if (Number.isNaN(weightNum) || weightNum <= 0 || weightNum > 100) {
      setError("Berat harus lebih dari 0 dan maksimal 100 kg");
      return;
    }
    const rp = Math.round(weightNum * rate.rupiahPerKg);
    const pt = Math.round(weightNum * rate.pointsPerKg);
    updateUser(user.email, {
      balance: user.balance + rp,
      points: user.points + pt,
      transactions: [
        ...user.transactions,
        {
          id: newTxId(),
          type: "setor",
          label: `${rate.kind} ${weightNum} kg`,
          amount: rp,
          points: pt,
          date: new Date().toISOString(),
        },
      ],
    });
    setSuccess(`Setoran tercatat: ${formatRupiah(rp)} dan ${pt} poin`);
    setWeight("");
  }

  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  const inputCls =
    "h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-[13px] text-foreground outline-none focus:border-accent";

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Keuangan</h1>
        <Link href="/qr" className="btn-secondary h-9">
          <IconQrcode size={16} stroke={1.5} />
          Tarik tunai
          <IconArrowRight size={14} stroke={1.5} />
        </Link>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr]">
        {/* Ringkasan + papan harga */}
        <div className="flex flex-col gap-4">
          <section className="card p-6">
            <p className="text-[12px] text-muted">Saldo</p>
            <p className="mt-1 font-mono text-[32px] leading-none tracking-[-0.02em]">
              {formatRupiah(user.balance)}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="text-[12px] text-muted">Poin</span>
              <span className="font-mono text-[13px] text-signal">{user.points}</span>
            </div>
          </section>

          <section className="card">
            <div className="px-6 pt-5">
              <h2 className="text-[14px] font-medium">Tarif setor</h2>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                per kilogram
              </p>
            </div>
            <table className="mt-3 w-full text-left text-[12px]">
              <thead>
                <tr className="border-y border-border text-muted">
                  <th className="px-6 py-2 font-normal">Jenis</th>
                  <th className="px-3 py-2 text-right font-normal">Rp/kg</th>
                  <th className="px-6 py-2 text-right font-normal">Poin/kg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {WASTE_RATES.map((r) => (
                  <tr key={r.kind}>
                    <td className="px-6 py-2.5 text-foreground">{r.kind}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-secondary">
                      {r.rupiahPerKg.toLocaleString("id-ID")}
                    </td>
                    <td className="px-6 py-2.5 text-right font-mono text-signal">{r.pointsPerKg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        {/* Form setoran */}
        <section className="card h-fit p-6">
          <h2 className="text-[14px] font-medium">Catat setoran</h2>
          <p className="mt-1 text-[12px] leading-5 text-secondary">
            Masukkan berat yang terbaca di mesin ATM Sampah.
          </p>
          <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-4" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-secondary">Jenis sampah</span>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value)}
                className={inputCls}
              >
                {WASTE_RATES.map((r) => (
                  <option key={r.kind} value={r.kind}>
                    {r.kind}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-secondary">Berat (kg)</span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0"
                className={`${inputCls} font-mono`}
              />
            </label>

            <div className="rounded-[8px] border border-border bg-surface-raised px-4 py-3">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] text-muted">Perkiraan saldo</span>
                <span className="font-mono text-[13px] text-foreground">{formatRupiah(rupiah)}</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-[12px] text-muted">Perkiraan poin</span>
                <span className="font-mono text-[13px] text-signal">{points}</span>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-[12px] text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="text-[12px] text-accent">
                {success}
              </p>
            )}

            <button type="submit" className="btn-primary justify-center">
              Catat setoran
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
