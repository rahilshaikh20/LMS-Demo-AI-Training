import mysql from 'mysql2/promise'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import dotenv from 'dotenv'

dotenv.config()

const __dirname = dirname(fileURLToPath(import.meta.url))

export async function initializeDatabase() {
  const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: Number(process.env.DB_PORT) || 3306,
    multipleStatements: true,
  }

  const schemaPath = join(__dirname, 'sql/schema.sql')
  const sql = readFileSync(schemaPath, 'utf8')

  const conn = await mysql.createConnection(config)
  try {
    await conn.query(sql)
    console.log('MySQL ready: lms_portal.Contact table verified')
  } finally {
    await conn.end()
  }
}
