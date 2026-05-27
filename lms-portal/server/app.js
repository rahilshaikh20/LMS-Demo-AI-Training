import express from 'express'
import cors from 'cors'
import pool from './db.js'
import { validateContactPayload } from './validation.js'

export function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.get('/api/health', async (_req, res) => {
    try {
      await pool.query('SELECT 1')
      res.json({ status: 'ok', database: 'connected' })
    } catch {
      res.status(503).json({ status: 'error', message: 'Database unavailable' })
    }
  })

  app.post('/api/contact', async (req, res) => {
    const payload = req.body || {}
    const errors = validateContactPayload(payload)

    if (errors.length) {
      return res.status(400).json({ message: errors.join(' ') })
    }

    try {
      const [result] = await pool.query(
        `INSERT INTO Contact (Name, Designation, Location, Subject, Message, Email, Phone)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          payload.name.trim(),
          payload.designation.trim(),
          payload.location.trim(),
          payload.subject.trim(),
          payload.message.trim(),
          payload.email.trim(),
          payload.phone.trim(),
        ]
      )

      res.status(201).json({
        data: {
          id: result.insertId,
          status: 'received',
          message: 'Your inquiry has been saved successfully.',
        },
      })
    } catch (err) {
      console.error('Contact insert failed:', err.message)
      res.status(500).json({
        message:
          'Unable to save contact inquiry. Ensure MySQL is running and the Contact table exists in phpMyAdmin.',
      })
    }
  })

  return app
}
