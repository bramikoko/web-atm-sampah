"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { IconCamera, IconCheck, IconScan } from "@tabler/icons-react";
import { formatRupiah, newTxId, updateUser } from "@/lib/store";
import { useActiveLocations, useCurrentUser } from "@/lib/hooks";

const QUICK_AMOUNTS = [10000, 20000, 50000, 100000];

function QrInner() {
  const searchParams = useSearchParams();
  const urlCode = searchParams.get("code") ?? "";
  const user = useCurrentUser();
  const locations = useActiveLocations();

  const [locationId, setLocationId] = useState("");
  const [code, setCode] = useState(urlCode);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [cameraMsg, setCameraMsg] = useState("");
  const [success, setSuccess] = useState<{ txId: string; nominal: number; remaining: number } | null>(null);
  const [streaming, setStreaming] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const urlLocId = urlCode ? (locations.find((l) => l.code === urlCode)?.id ?? "") : "";
  const effectiveLocationId =
    locationId && locations.some((l) => l.id === locationId)
      ? locationId
      : urlLocId || (locations[0]?.id ?? "");

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  async function enableCamera() {
    setCameraMsg("");
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStreaming(true);
    } catch {
      setCameraMsg("Kamera tidak tersedia, gunakan kode manual");
      setStreaming(false);
    }
  }

  function simulateScan() {
    const loc = locations.find((l) => l.id === effectiveLocationId) ?? locations[0];
    if (loc) {
      setLocationId(loc.id);
      setCode(loc.code);
    } else {
      setCode("ATM-BJM-001");
    }
    setError("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(null);
    if (!user) return;

    const loc = locations.find((l) => l.id === effectiveLocationId);
    if (!loc) {
      setError("Pilih lokasi ATM terlebih dahulu");
      return;
    }
    if (!code.trim()) {
      setError("Kode QR wajib diisi");
      return;
    }
    const nominal = parseInt(amount.replace(/[^\d]/g, ""), 10);
    if (Number.isNaN(nominal) || nominal <= 0) {
      setError("Nominal harus lebih dari Rp0");
      return;
    }
    if (nominal % 1000 !== 0) {
      setError("Nominal harus kelipatan Rp1.000");
      return;
    }
    if (nominal > user.balance) {
      setError("Nominal melebihi saldo");
      return;
    }

    const txId = newTxId();
    const updated = updateUser(user.email, {
      balance: user.balance - nominal,
      transactions: [
        ...user.transactions,
        {
          id: txId,
          type: "tarik_qr",
          label: `Tarik tunai ${loc.name}`,
          amount: -nominal,
          points: 0,
          date: new Date().toISOString(),
        },
      ],
    });
    setSuccess({ txId, nominal, remaining: updated.balance });
  }

  if (!user) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  const inputCls =
    "h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-[13px] text-foreground outline-none focus:border-accent";
  const selectedLoc = locations.find((l) => l.id === effectiveLocationId);

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Tarik tunai</h1>
        <p className="font-mono text-[11px] text-muted">saldo {formatRupiah(user.balance)}</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Scan panel */}
        <section className="card p-5">
          <h2 className="text-[14px] font-medium">Pindai mesin</h2>
          <div className="mt-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[10px] border border-border bg-[#0c2619]">
            {streaming ? (
              <video ref={videoRef} className="h-full w-full object-cover" muted playsInline />
            ) : (
              <div className="flex flex-col items-center gap-2 text-[#9fc2ad]">
                <IconScan size={34} stroke={1.25} />
                <p className="text-[12px]">Pratinjau kamera</p>
              </div>
            )}
          </div>

          {cameraMsg && (
            <p role="alert" className="mt-3 text-[12px] text-signal">
              {cameraMsg}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={enableCamera} className="btn-secondary h-9">
              <IconCamera size={16} stroke={1.5} />
              Aktifkan kamera
            </button>
            <button type="button" onClick={simulateScan} className="btn-secondary h-9">
              <IconScan size={16} stroke={1.5} />
              Simulasikan scan
            </button>
          </div>

          <p className="mt-4 border-t border-border pt-3 text-[11px] leading-5 text-muted">
            Mode demo: tidak ada pemindaian QR nyata dan tidak ada transaksi ke mesin fisik.
          </p>
        </section>

        {/* Form */}
        <section className="card p-5">
          {success ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                <IconCheck size={20} stroke={1.75} />
              </span>
              <h2 className="mt-4 text-[16px] font-medium">Tarik tunai berhasil</h2>
              <p className="mt-1 font-mono text-[11px] text-muted">{success.txId}</p>
              <dl className="mt-5 w-full max-w-[16rem] border-t border-border pt-4 text-left">
                <div className="flex items-baseline justify-between py-1">
                  <dt className="text-[12px] text-muted">Nominal</dt>
                  <dd className="font-mono text-[13px]">{formatRupiah(success.nominal)}</dd>
                </div>
                <div className="flex items-baseline justify-between py-1">
                  <dt className="text-[12px] text-muted">Sisa saldo</dt>
                  <dd className="font-mono text-[13px]">{formatRupiah(success.remaining)}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => {
                  setSuccess(null);
                  setAmount("");
                  setCode("");
                }}
                className="btn-primary mt-6 h-9"
              >
                Selesai
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-[14px] font-medium">Tarik tunai manual</h2>
              <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-4" noValidate>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] text-secondary">Lokasi ATM</span>
                  <select
                    value={effectiveLocationId}
                    onChange={(e) => setLocationId(e.target.value)}
                    className={inputCls}
                  >
                    {locations.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.name} ({l.code})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] text-secondary">Kode QR</span>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="ATM-BJM-001"
                    className={`${inputCls} font-mono`}
                  />
                </label>

                {selectedLoc && (
                  <p className="font-mono text-[10px] text-muted">
                    {selectedLoc.name} · {selectedLoc.hours}
                  </p>
                )}

                <div>
                  <p className="text-[12px] text-secondary">Nominal cepat</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {QUICK_AMOUNTS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setAmount(String(n))}
                        aria-pressed={amount === String(n)}
                        className={`h-9 rounded-[8px] border text-[12px] font-mono transition-colors duration-150 ${
                          amount === String(n)
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-border text-secondary hover:bg-surface-raised"
                        }`}
                      >
                        {formatRupiah(n)}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] text-secondary">Nominal lain</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className={`${inputCls} font-mono`}
                  />
                </label>

                {error && (
                  <p role="alert" className="text-[12px] text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-primary justify-center">
                  Tarik tunai
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default function QrPage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>}>
      <QrInner />
    </Suspense>
  );
}
