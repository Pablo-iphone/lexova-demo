import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell, Notice } from "@/components/auth/AuthShell";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";

export const metadata: Metadata = { title: "Definir contraseña", robots: { index: false } };

export default async function SetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { token } = await searchParams;
  const value = Array.isArray(token) ? token[0] : token;

  return (
    <AuthShell title="Define tu contraseña" subtitle="Elige una contraseña segura para entrar a Lexova.">
      {value ? (
        <SetPasswordForm token={value} />
      ) : (
        <div className="space-y-5">
          <Notice tone="error">El enlace no es válido. Revisa que lo hayas copiado completo.</Notice>
          <Link href="/recuperar-contrasena" className="block text-center text-sm font-medium text-celeste-300">
            Solicitar un enlace nuevo
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
