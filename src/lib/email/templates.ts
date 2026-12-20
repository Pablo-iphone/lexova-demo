import type { EmailMessage } from "./send";

const appUrl = () => process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

function layout(title: string, body: string): string {
  return `<!doctype html>
<html lang="es">
  <body style="margin:0;background:#f4f6fa;font-family:Arial,Helvetica,sans-serif;color:#1a2238;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;">
          <tr><td style="background:#0A1528;padding:24px 32px;">
            <span style="font-family:Georgia,serif;font-size:24px;color:#D4B062;">Lexova</span>
          </td></tr>
          <tr><td style="padding:32px;">
            <h1 style="font-family:Georgia,serif;font-size:22px;margin:0 0 16px;">${title}</h1>
            ${body}
          </td></tr>
          <tr><td style="padding:16px 32px 32px;font-size:12px;color:#6b7590;">
            Recibiste este correo porque tienes una cuenta en Lexova. Si no fuiste tú, ignóralo.
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

function button(href: string, label: string): string {
  return `<p style="margin:24px 0;"><a href="${href}" style="display:inline-block;background:#C29A42;color:#0A1528;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:8px;">${label}</a></p>
<p style="font-size:13px;color:#6b7590;">Si el botón no funciona, copia este enlace en tu navegador:<br><a href="${href}" style="color:#2A4170;word-break:break-all;">${href}</a></p>`;
}

export function resetPasswordEmail(to: string, link: string): EmailMessage {
  return {
    to,
    subject: "Restablece tu contraseña de Lexova",
    html: layout(
      "Restablece tu contraseña",
      `<p>Recibimos una solicitud para restablecer la contraseña de <strong>${to}</strong>.</p>
<p>El enlace es de un solo uso y vence en 1 hora.</p>
${button(link, "Crear nueva contraseña")}
<p>Si no lo solicitaste, puedes ignorar este correo: tu contraseña actual sigue funcionando.</p>`,
    ),
    text: `Restablece tu contraseña de Lexova (vence en 1 hora):\n${link}\n\nSi no lo solicitaste, ignora este correo.`,
  };
}

export function invitationEmail(to: string, despacho: string, invitadoPor: string, link: string): EmailMessage {
  return {
    to,
    subject: `${invitadoPor} te invitó a ${despacho} en Lexova`,
    html: layout(
      "Te invitaron a Lexova",
      `<p><strong>${invitadoPor}</strong> te invitó a unirte al despacho <strong>${despacho}</strong> en Lexova, el software de gestión legal del equipo.</p>
<p>Tu usuario será: <strong>${to}</strong></p>
<p>Define tu contraseña para activar tu cuenta. El enlace es de un solo uso y vence en 7 días.</p>
${button(link, "Aceptar invitación")}`,
    ),
    text: `${invitadoPor} te invitó a unirte a ${despacho} en Lexova.\n\nTu usuario: ${to}\n\nDefine tu contraseña (vence en 7 días):\n${link}`,
  };
}
