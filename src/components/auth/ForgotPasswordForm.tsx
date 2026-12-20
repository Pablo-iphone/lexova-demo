"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { inputClass, labelClass, Notice } from "./AuthShell";

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    const res = await fetch("/api/password/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };

    if (!res.ok) {
      setError(data.error ?? "No pudimos procesar la solicitud.");
      setLoading(false);
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <Notice tone="success">
        Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña. Vence en 1 hora.
      </Notice>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && <Notice tone="error">{error}</Notice>}
      <div>
        <label htmlFor="email" className={labelClass}>
          Correo electrónico
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
      </div>
      <button type="submit" disabled={loading} className={buttonClass("primary", "w-full py-3")}>
        {loading ? "Enviando…" : "Enviar enlace"}
      </button>
    </form>
  );
}
