import { createClient } from '@libsql/client'
import { mkdirSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Ensure the data directory exists beside the server root
const dataDir = path.resolve(__dirname, '../../../data')
mkdirSync(dataDir, { recursive: true })

const raw = process.env.DATABASE_URL || './data/focussport.db'
const url  = raw.startsWith('file:')
  ? raw
  : `file:${path.resolve(__dirname, '../../../', raw)}`

export const db = createClient({ url })

export function mapRows({ columns, rows }) {
  return rows.map(row => Object.fromEntries(columns.map((col, i) => [col, row[i]])))
}
