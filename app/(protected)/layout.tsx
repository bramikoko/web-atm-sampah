"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import AppNavbar from "@/components/AppNavbar";
import { useCurrentUser, useMounted } from "@/lib/hooks";
import { setSession } from "@/lib/store";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const mounted = useMounted();
  const user = useCurrentUser();

  useEffect(() => {
    if (!mounted) return;
    if (!user || !user.active) {
      if (user && !user.active) setSession(null);
      router.replace("/login");
    }
  }, [mounted, user, router]);

  if (!mounted || !user || !user.active) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center text-sm text-emerald-950/70 dark:text-white/70">
        Memuat…
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <AppNavbar />
      <main className="pb-24 md:pb-8">{children}</main>
    </div>
  );
}
