"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser, useMounted } from "@/lib/hooks";

export default function SuperadminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const mounted = useMounted();
  const user = useCurrentUser();

  useEffect(() => {
    if (!mounted) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.role === "admin") {
      router.replace("/admin");
      return;
    }
    if (user.role === "user") {
      router.replace("/dashboard");
    }
  }, [mounted, user, router]);

  if (!mounted || !user || user.role !== "superadmin") {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center text-sm text-emerald-950/70 dark:text-white/70">
        Memuat…
      </div>
    );
  }

  return <>{children}</>;
}
