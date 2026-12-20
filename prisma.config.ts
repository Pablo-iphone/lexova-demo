import "dotenv/config";
import { defineConfig } from "prisma/config";

// La CLI de Prisma (migraciones) usa la conexión directa de Neon, sin pooler.
// En tiempo de ejecución la app usa DATABASE_URL (pooled) desde src/lib/prisma.ts.
// Se lee con process.env (y no con env()) para que `prisma generate` funcione
// aunque DIRECT_URL no esté definida, p. ej. en npm install o en el build.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? "",
    // Opcional: BD temporal para `migrate dev`. Necesaria con `prisma dev` (local).
    shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL || undefined,
  },
});
