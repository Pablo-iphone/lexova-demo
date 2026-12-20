# Lexova · Demo

> **Versión demo de un proyecto en desarrollo**, publicada como parte de mi portafolio.
> No es un servicio comercial: no hay cobros y no se pide método de pago.
> No subas datos reales ni confidenciales; los datos se pueden borrar en cualquier momento.

**Demo en vivo:** [Pendiente: enlace de Vercel]

## Qué es Lexova

Lexova es un software de gestión legal en español para despachos de abogados pequeños y medianos
(de 1 a 20 abogados). Reúne en un solo panel los expedientes, los clientes, los plazos procesales, las
tareas, los documentos y la cobranza del despacho, con permisos por rol.

## El problema que resuelve

Muchos despachos llevan sus asuntos en hojas de cálculo, carpetas sueltas y chats. Eso provoca plazos
procesales olvidados, documentos difíciles de encontrar, cobros sin seguimiento y poca visibilidad para
el titular sobre la carga de cada abogado. Lexova centraliza esa información y muestra lo urgente primero.

## Funciones principales (lo que funciona en esta demo)

- **Registro abierto sin pago**: cada cuenta nueva recibe su propio despacho con clientes, expedientes,
  plazos, tareas, documentos y cobros **ficticios**, aislado del resto.
- **Panel por roles**:
  - **ADMIN**: ve todo el despacho, estadísticas, plazos próximos, cobranza y actividad reciente.
  - **ABOGADO**: solo ve su propia cartera.
- **Aislamiento multi-despacho**: toda consulta filtra por despacho (y por abogado cuando aplica). Un
  registro ajeno responde igual que uno inexistente.
- **Secciones**: expedientes, clientes, plazos, tareas, documentos, finanzas y mensajes (de consulta).
- **Equipo**: el ADMIN invita abogados, reenvía invitaciones y desactiva o reactiva usuarios, con el
  límite de lugares del plan validado en el servidor.
- **Autenticación**: correo y contraseña con NextAuth y bcrypt, recuperación de contraseña con tokens de
  un solo uso.
- **Landing** con módulos, planes (precios ilustrativos) y preguntas frecuentes.

La landing describe la visión completa del producto. Algunas funciones que menciona (por ejemplo, el
generador de documentos con IA o el portal del cliente) **todavía no están implementadas**, y las
secciones del panel son de solo lectura por ahora.

## Stack tecnológico

- **Next.js 16** (App Router, Server Components, Server Actions) + **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Prisma 7** con **PostgreSQL** (Neon en la nube, `@prisma/adapter-pg`)
- **NextAuth 4** (Credentials + JWT) y **bcryptjs**
- **Nodemailer** (opcional; sin SMTP, los correos no se envían)
- Despliegue en **Vercel**

> El proyecto original integra **Stripe** (Checkout, webhooks y portal de facturación). En esta demo esa
> integración se retiró: la app compila y funciona sin ninguna variable de Stripe.

## Capturas de pantalla

| Vista | Captura |
| --- | --- |
| Landing | [Pendiente: captura de la landing] |
| Registro de cuenta demo | [Pendiente: captura del registro] |
| Panel del ADMIN | [Pendiente: captura del panel ADMIN] |
| Detalle de expediente | [Pendiente: captura de un expediente] |
| Ajustes y equipo | [Pendiente: captura de ajustes] |

## Cómo correrlo en local

Requisitos: **Node.js 20.19 o superior** y una base PostgreSQL (una base nueva de Neon o la base local
de Prisma).

```bash
# 1. Instalar dependencias
npm install

# 2. Variables de entorno
cp .env.example .env
#    Rellena DATABASE_URL, DIRECT_URL, NEXTAUTH_SECRET y SEED_PASSWORD.
#    Deja NEXT_PUBLIC_DEMO_MODE="true".
```

**Opción A: Neon.** Crea un proyecto nuevo (o una branch exclusiva para la demo, nunca la de
producción) y copia la cadena *pooled* en `DATABASE_URL` y la *directa* en `DIRECT_URL`.

**Opción B: base local de Prisma.**

```bash
npx prisma dev            # deja esta terminal abierta
# Copia la URL postgres://... que imprime en DATABASE_URL y DIRECT_URL.
```

Después:

```bash
# 3. Crear las tablas y cargar los datos de ejemplo ficticios
npm run db:demo

# 4. Arrancar en http://localhost:3000
npm run dev
```

Entra a `/registro` para crear una cuenta demo, o inicia sesión con una cuenta del seed
(`admin@lopez.test`, `pedro@lopez.test`, `ana@lopez.test` o `sofia@morales.test`) usando la contraseña que
pusiste en `SEED_PASSWORD`.

### Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | `prisma generate` + build de producción |
| `npm run db:demo` | Aplica las migraciones y carga los datos ficticios |
| `npm run db:seed` | Solo vuelve a cargar los datos ficticios (idempotente) |
| `npm run db:studio` | Abre Prisma Studio |

## Despliegue en Vercel

Variables de entorno necesarias (ninguna de Stripe):

| Variable | Valor |
| --- | --- |
| `NEXT_PUBLIC_DEMO_MODE` | `true` |
| `DATABASE_URL` | Cadena *pooled* de la base demo en Neon |
| `NEXTAUTH_SECRET` | Cadena aleatoria (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | URL pública del despliegue |
| `NEXT_PUBLIC_APP_URL` | URL pública del despliegue |

`DIRECT_URL` y `SEED_PASSWORD` solo hacen falta en tu máquina para ejecutar `npm run db:demo` contra Neon.

## Estructura

```
prisma/              esquema, migraciones y seed de datos ficticios
src/app/             rutas (landing, registro, login, panel, términos, API)
src/components/      landing, autenticación y panel
src/lib/             auth, permisos, Prisma, modo demo, datos de ejemplo, correo
src/proxy.ts         protege /dashboard (middleware de Next 16)
```

## Aviso

Proyecto demostrativo. Los apartados legales formales están marcados como pendientes en
[`/terminos`](src/app/terminos/page.tsx): [Pendiente: Política de privacidad] y
[Pendiente: Términos de uso comerciales].
