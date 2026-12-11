"use client";

import { useState } from "react";
import { deleteUser, formatRupiah, setUserActive, setUserRole } from "@/lib/store";
import { useCurrentUser, useUsers } from "@/lib/hooks";
import { ROLE_LABELS, type Role } from "@/lib/types";

export default function SuperadminPage() {
  const me = useCurrentUser();
  const users = useUsers();
  const [confirmDeleteEmail, setConfirmDeleteEmail] = useState<string | null>(null);

  if (!me) {
    return <p className="mx-auto max-w-[1100px] px-6 py-16 text-[13px] text-muted">Memuat…</p>;
  }

  const counts: Record<Role, number> = {
    superadmin: users.filter((u) => u.role === "superadmin").length,
    admin: users.filter((u) => u.role === "admin").length,
    user: users.filter((u) => u.role === "user").length,
  };

  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Panel superadmin</h1>
        <p className="font-mono text-[11px] text-muted">Super admin</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border lg:grid-cols-4">
        {[
          { k: "Super admin", v: counts.superadmin },
          { k: "Admin", v: counts.admin },
          { k: "User", v: counts.user },
          { k: "Nonaktif", v: users.filter((u) => !u.active).length },
        ].map((s) => (
          <div key={s.k} className="bg-surface px-5 py-4">
            <dt className="text-[11px] text-muted">{s.k}</dt>
            <dd className="mt-1 font-mono text-[20px] leading-none">{s.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 overflow-x-auto rounded-[14px] border border-border bg-surface">
        <table className="w-full min-w-[760px] text-left text-[12px]">
          <thead>
            <tr className="border-b border-border bg-surface-raised text-muted">
              <th className="px-4 py-2.5 font-normal">Nama</th>
              <th className="px-4 py-2.5 font-normal">Email</th>
              <th className="px-4 py-2.5 font-normal">Peran</th>
              <th className="px-4 py-2.5 text-right font-normal">Saldo</th>
              <th className="px-4 py-2.5 text-right font-normal">Poin</th>
              <th className="px-4 py-2.5 font-normal">Status</th>
              <th className="px-4 py-2.5 font-normal">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((u) => {
              const isSuper = u.role === "superadmin";
              const isMe = u.email.toLowerCase() === me.email.toLowerCase();
              const confirming = confirmDeleteEmail === u.email;
              return (
                <tr key={u.email}>
                  <td className="px-4 py-3">
                    {u.name}
                    {isMe ? <span className="ml-1 font-mono text-[10px] text-muted">(kamu)</span> : null}
                  </td>
                  <td className="px-4 py-3 text-secondary">{u.email}</td>
                  <td className="px-4 py-3">
                    {isSuper ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        {ROLE_LABELS[u.role]}
                      </span>
                    ) : (
                      <>
                        <label className="sr-only" htmlFor={`role-${u.email}`}>
                          Peran {u.email}
                        </label>
                        <select
                          id={`role-${u.email}`}
                          value={u.role}
                          onChange={(e) => setUserRole(u.email, e.target.value as Role)}
                          className="h-8 rounded-[6px] border border-border bg-surface px-2 text-[12px] outline-none focus:border-accent"
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-secondary">{formatRupiah(u.balance)}</td>
                  <td className="px-4 py-3 text-right font-mono text-signal">{u.points}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                        u.active ? "text-accent" : "text-muted"
                      }`}
                    >
                      {u.active ? "aktif" : "nonaktif"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {!isSuper && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setUserActive(u.email, !u.active)}
                          className="btn-secondary h-8 text-[12px]"
                        >
                          {u.active ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                        {!isMe &&
                          (confirming ? (
                            <span className="inline-flex items-center gap-1.5">
                              <span className="text-[11px] text-secondary">Hapus?</span>
                              <button
                                type="button"
                                onClick={() => {
                                  deleteUser(u.email);
                                  setConfirmDeleteEmail(null);
                                }}
                                className="h-8 rounded-[6px] bg-red-600 px-3 text-[12px] font-medium text-white hover:bg-red-700"
                              >
                                Ya
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteEmail(null)}
                                className="btn-secondary h-8 text-[12px]"
                              >
                                Batal
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteEmail(u.email)}
                              className="h-8 rounded-[6px] border border-border px-2.5 text-[12px] text-secondary hover:bg-surface-raised"
                            >
                              Hapus
                            </button>
                          ))}
                      </div>
                    )}
                    {isSuper && <span className="text-[11px] text-muted">dilindungi</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
