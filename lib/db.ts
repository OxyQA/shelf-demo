import { Pool, type QueryResultRow } from "pg";

const globalForPool = globalThis as unknown as { shelfPool?: Pool };

function pool(): Pool {
  if (!globalForPool.shelfPool) {
    const connectionString = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not set");
    globalForPool.shelfPool = new Pool({ connectionString, max: 3 });
  }
  return globalForPool.shelfPool;
}

export async function sql<T extends QueryResultRow>(text: string, params: unknown[] = []): Promise<T[]> {
  const result = await pool().query<T>(text, params);
  return result.rows;
}
