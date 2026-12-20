import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (!transporter) {
    const server = process.env.EMAIL_SERVER;
    if (!server) throw new Error("Falta EMAIL_SERVER");
    transporter = nodemailer.createTransport(server);
  }
  return transporter;
}

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendEmail(message: EmailMessage): Promise<void> {
  // Sin SMTP configurado no se envía nada (la demo funciona sin correo).
  // En desarrollo el correo se imprime en la consola; en producción solo se registra el aviso.
  if (!process.env.EMAIL_SERVER) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[email:dev] Para: ${message.to}\nAsunto: ${message.subject}\n${message.text}\n`);
    } else {
      console.info(`[email] EMAIL_SERVER no configurado: no se envió "${message.subject}".`);
    }
    return;
  }

  await getTransporter().sendMail({
    from: process.env.EMAIL_FROM,
    ...message,
  });
}
