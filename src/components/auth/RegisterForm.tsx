"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { registrarCuentaDemo, type RegistroState } from "@/app/registro/actions";
import { buttonClass } from "@/components/ui/Button";
import { MIN_PASSWORD_LENGTH } from "@/lib/password-rules";
import { inputClass, labelClass, Notice } from "./AuthShell";

const initial: RegistroState = { ok: false, error: null };

export function RegisterForm() {
  const router = useRouter();
  const [state, action, pending] = useActionState(registrarCuentaDemo, initial);
  const [signInError, setSignInError] = useState<string | null>(null);
  // Se guarda al enviar: hace falta para iniciar sesión tras crear la cuenta.
  const passwordRef = useRef("");

  // Cuenta creada: inicia sesión con el mismo correo y contraseña y entra al panel.
  useEffect(() => {
    if (!state.ok) return;
    signIn("credentials", { email: state.email, password: passwordRef.current, redirect: false }).then(
      (res) => {
        if (!res || res.error) {
          setSignInError("Tu cuenta se creó, pero no pudimos iniciar sesión. Entra desde «Iniciar sesión».");
          return;
        }
        router.push("/dashboard");
        router.refresh();
      },
    );
  }, [state, router]);

  const error = (!state.ok && state.error) || signInError;
  const busy = pending || (state.ok && !signInError);

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        // Se llama a la acción a mano para que React no vacíe el formulario si hay un error.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        passwordRef.current = String(data.get("password") ?? "");
        setSignInError(null);
        startTransition(() => action(data));
      }}
    >
      {error && <Notice tone="error">{error}</Notice>}

      <div>
        <label htmlFor="nombre" className={labelClass}>
          Tu nombre
        </label>
        <input id="nombre" name="nombre" autoComplete="name" required maxLength={80} className={inputClass} />
      </div>

      <div>
        <label htmlFor="despacho" className={labelClass}>
          Nombre del despacho <span className="text-slate-500">(opcional, puede ser inventado)</span>
        </label>
        <input id="despacho" name="despacho" maxLength={80} placeholder="Mi despacho (demo)" className={inputClass} />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Correo electrónico
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={120} className={inputClass} />
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>
          Contraseña <span className="text-slate-500">(mínimo {MIN_PASSWORD_LENGTH} caracteres)</span>
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="confirm" className={labelClass}>
          Confirma la contraseña
        </label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          className={inputClass}
        />
      </div>

      {/* Campo trampa para bots */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="sitio_web">Sitio web</label>
        <input id="sitio_web" name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
        <input
          type="checkbox"
          name="acepta"
          required
          className="mt-1 size-4 shrink-0 rounded border-white/20 bg-navy-950 accent-gold-400"
        />
        <span>
          Acepto el{" "}
          <Link href="/terminos" target="_blank" className="font-medium text-gold-300 hover:text-gold-400">
            aviso de versión demo
          </Link>
          : es un proyecto de portafolio, sin cobros, y no subiré datos reales ni confidenciales.
        </span>
      </label>

      <button type="submit" disabled={busy} className={buttonClass("primary", "w-full py-3")}>
        {busy ? "Creando tu cuenta…" : "Crear cuenta demo"}
      </button>
    </form>
  );
}
