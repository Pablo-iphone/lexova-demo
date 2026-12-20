"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { MIN_PASSWORD_LENGTH } from "@/lib/password-rules";
import { inputClass, labelClass, Notice } from "./AuthShell";

export function SetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirm = String(form.get("confirm") ?? "");

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`);
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);
    const res = await fetch("/api/password/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      setError(data.error ?? "No pudimos guardar tu contraseña.");
      setLoading(false);
      return;
    }
    router.push("/login?contrasena=lista");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && <Notice tone="error">{error}</Notice>}
      <div>
        <label htmlFor="password" className={labelClass}>
          Nueva contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={MIN_PASSWORD_LENGTH}
          required
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-slate-500">Mínimo {MIN_PASSWORD_LENGTH} caracteres.</p>
      </div>
      <div>
        <label htmlFor="confirm" className={labelClass}>
          Confirma la contraseña
        </label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" required className={inputClass} />
      </div>
      <button type="submit" disabled={loading} className={buttonClass("primary", "w-full py-3")}>
        {loading ? "Guardando…" : "Guardar contraseña"}
      </button>
    </form>
  );
}
