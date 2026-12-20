import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { AuthShell, Notice } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { authOptions } from "@/lib/auth";
import { isDemoMode } from "@/lib/demo";

export const metadata: Metadata = { title: "Crear cuenta demo", robots: { index: false } };

export default async function RegistroPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");

  if (!isDemoMode()) {
    return (
      <AuthShell title="Registro no disponible">
        <Notice tone="info">El registro abierto solo está disponible en la versión demo.</Notice>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Crear cuenta demo"
      subtitle="Sin tarjeta y sin cobros. Tu cuenta tendrá su propio despacho con clientes y expedientes ficticios para que explores Lexova."
    >
      <RegisterForm />
      <p className="mt-6 text-center text-sm text-slate-400">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-gold-300 hover:text-gold-400">
          Iniciar sesión
        </Link>
      </p>
    </AuthShell>
  );
}
