import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config({ path: new URL('./.env', import.meta.url) })

const { Pool } = pg

export const pool = new Pool({
  host: process.env.PGHOST ?? '127.0.0.1',
  port: Number(process.env.PGPORT ?? 5432),
  user: process.env.PGUSER ?? 'postgres',
  password: process.env.PGPASSWORD ?? '',
  database: process.env.PGDATABASE ?? 'malyshok',
})

export async function query(text, params) {
  const res = await pool.query(text, params)
  return res
}
