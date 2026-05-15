import 'dotenv/config'
import app from './app.js'
import { runMigrations } from './database/migrations.js'
import { seedQuotes }    from './data/seed.js'

const PORT = process.env.PORT || 3001

async function main() {
  await runMigrations()
  await seedQuotes()

  app.listen(PORT, () => {
    console.log(`[FocusSport API] Running on http://localhost:${PORT}`)
  })
}

main().catch(err => {
  console.error('[Startup error]', err)
  process.exit(1)
})
