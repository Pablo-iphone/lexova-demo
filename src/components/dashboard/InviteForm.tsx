"use client";

import { useActionState, useEffect, useRef } from "react";
import { invitarAbogado, type InviteState } from "@/app/dashboard/ajustes/actions";
import { buttonClass } from "@/components/ui/Button";

const inputClass =
  "mt-1.5 block w-full rounded-xl border-0 bg-pastel-50 px-3.5 py-2.5 text-slate-900 ring-1 ring-pastel-300 placeholder:text-slate-400 focus:ring-2 focus:ring-marino-700 focus:outline-none disabled:opacity-60";

export function InviteForm({ disabled, disabledReason }: { disabled: boolean; disabledReason?: string }) {
  const [state, action, pending] = useActionState<InviteState, FormData>(invitarAbogado, {});
  const formRef = useRef<HTMLFormElement>(null);

  // Limpia el formulario tras una invitación correcta.
  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="invite-name" className="text-sm font-medium text-slate-700">
            Nombre
          </label>
          <input
            id="invite-name"
            name="name"
            required
            disabled={disabled}
            placeholder="Lic. Laura Pérez"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="invite-email" className="text-sm font-medium text-slate-700">
            Correo electrónico
          </label>
          <input
            id="invite-email"
            name="email"
            type="email"
            required
            disabled={disabled}
            placeholder="laura@tudespacho.mx"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={disabled || pending} className={buttonClass("panel", "sm:w-auto")}>
          {pending ? "Enviando…" : "Enviar invitación"}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {state.ok ? (
            <span className="text-emerald-700">
              {state.ok}
              {disabled && " Con esta invitación ocupaste todos los lugares de tu plan."}
            </span>
          ) : state.error ? (
            <span className="text-red-700">{state.error}</span>
          ) : disabled && disabledReason ? (
            <span className="text-orange-700">{disabledReason}</span>
          ) : (
            <span className="text-slate-500">Recibirá un enlace para definir su contraseña (vence en 7 días).</span>
          )}
        </p>
      </div>
    </form>
  );
}
