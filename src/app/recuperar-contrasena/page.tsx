import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="¿Olvidaste tu contraseña?"
      subtitle="Escribe tu correo y te enviaremos un enlace para crear una nueva."
    >
      <ForgotPasswordForm />
      <p className="mt-6 text-center text-sm text-slate-400">
        <Link href="/login" className="font-medium text-celeste-300 hover:text-celeste-200">
          Volver a iniciar sesión
        </Link>
      </p>
    </AuthShell>
  );
}
