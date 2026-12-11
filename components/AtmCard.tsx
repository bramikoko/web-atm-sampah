import { IconRecycle } from "@tabler/icons-react";

interface AtmCardProps {
  name: string;
  balance: string;
  number?: string;
}

export default function AtmCard({ name, balance, number = "6032 •••• •••• 001" }: AtmCardProps) {
  return (
    <div className="relative overflow-hidden rounded-[14px] bg-[#0c2619] p-6 text-[#e9f3ed] shadow-[0_20px_44px_-28px_rgba(8,38,25,0.7)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#3f7a5c]/40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full border border-[#3f7a5c]/30"
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#93bda6]">ATM SAMPAH</p>
          <p className="mt-1 text-[12px] text-[#c6dcce]">Banjarmasin</p>
        </div>
        <IconRecycle size={22} stroke={1.5} className="text-[#7cc49b]" />
      </div>

      <div className="relative mt-8 h-8 w-11 rounded-[4px] bg-[#c9a15e]">
        <div className="absolute inset-x-1.5 top-2 border-t border-[#a9843f]/70" />
        <div className="absolute inset-x-1.5 bottom-2 border-t border-[#a9843f]/70" />
      </div>

      <p className="relative mt-7 font-mono text-[14px] tracking-[0.16em]">{number}</p>

      <div className="relative mt-5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[9px] tracking-[0.16em] text-[#93bda6]">PEMILIK</p>
          <p className="mt-1 truncate text-[13px]">{name}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-mono text-[9px] tracking-[0.16em] text-[#93bda6]">SALDO</p>
          <p className="mt-1 font-mono text-[13px]">{balance}</p>
        </div>
      </div>
    </div>
  );
}
