import { initializeDatabase } from '../server/initDb.js'

initializeDatabase()
  .then(() => console.log('Database setup complete.'))
  .catch((err) => {
    console.error('Setup failed:', err.message)
    process.exit(1)
  })
