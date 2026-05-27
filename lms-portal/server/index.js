import dotenv from 'dotenv'
import { createApp } from './app.js'
import { initializeDatabase } from './initDb.js'

dotenv.config()

const PORT = process.env.PORT || 3001

async function isApiRunning() {
  try {
    const res = await fetch(`http://localhost:${PORT}/api/health`)
    const body = await res.json()
    return res.ok && body.status === 'ok'
  } catch {
    return false
  }
}

async function start() {
  try {
    await initializeDatabase()
  } catch (err) {
    console.error('Database initialization failed:', err.message)
    console.error('Check MySQL is running and credentials in .env are correct.')
    console.error('phpMyAdmin: http://localhost/phpmyadmin/index.php')
    process.exit(1)
  }

  if (await isApiRunning()) {
    console.log(`LMS API already running on http://localhost:${PORT}`)
    return
  }

  const app = createApp()
  const server = app.listen(PORT, () => {
    console.log(`LMS API server running on http://localhost:${PORT}`)
    console.log('phpMyAdmin: http://localhost/phpmyadmin/index.php')
  })

  server.on('error', async (err) => {
    if (err.code === 'EADDRINUSE') {
      if (await isApiRunning()) {
        console.log(`LMS API already running on http://localhost:${PORT}`)
        return
      }
      console.error(`Port ${PORT} is in use. Stop the other process or change PORT in .env`)
      process.exit(1)
    }
    throw err
  })
}

start()
