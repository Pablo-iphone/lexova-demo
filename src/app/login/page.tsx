import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { AuthShell, Notice } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = { title: "Iniciar sesión" };

/** Solo permite redirecciones internas para evitar open redirects. */
function safeCallback(value: string | string[] | undefined): string {
  const url = Array.isArray(value) ? value[0] : value;
  return url && url.startsWith("/") && !url.startsWith("//") ? url : "/dashboard";
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const callbackUrl = safeCallback(params.callbackUrl);

  const session = await getServerSession(authOptions);
  if (session) redirect(callbackUrl);

  return (
    <AuthShell title="Iniciar sesión" subtitle="Entra con el correo con el que creaste tu cuenta demo.">
      {params.contrasena === "lista" && (
        <div className="mb-5">
          <Notice tone="success">Tu contraseña quedó guardada. Ya puedes iniciar sesión.</Notice>
        </div>
      )}
      <LoginForm callbackUrl={callbackUrl} />
      <p className="mt-6 text-center text-sm text-slate-400">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/registro" className="font-medium text-gold-300 hover:text-gold-400">
          Crear cuenta demo
        </Link>
      </p>
    </AuthShell>
  );
}
