import { NextResponse } from "next/server";
import { getApiUser, getExpedienteForUser } from "@/lib/permissions";

export const runtime = "nodejs";

/**
 * Ejemplo de API protegida: devuelve un expediente solo si está dentro del
 * alcance del usuario. Ajeno (otro abogado u otro despacho) o inexistente → 403,
 * con el mismo mensaje, para no revelar qué expedientes existen.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { user, status } = await getApiUser();
  if (!user) {
    return NextResponse.json(
      { error: status === 401 ? "No autenticado." : "Tu cuenta no tiene acceso." },
      { status },
    );
  }

  const { id } = await params;
  const expediente = await getExpedienteForUser(user, id);
  if (!expediente) {
    return NextResponse.json({ error: "No tienes acceso a este expediente." }, { status: 403 });
  }

  return NextResponse.json({ expediente });
}
