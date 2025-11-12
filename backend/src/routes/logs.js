import express from 'express'
import logger from '../utils/logger.js'

const router = express.Router()

// Accepts JSON: { level?: 'info'|'warn'|'error', message: string, meta?: object }
router.post('/', (req, res) => {
  const { level = 'info', message, meta } = req.body || {}
  if (!message) return res.status(400).json({ message: 'message is required' })

  try {
    if (level === 'error') logger.error(message, meta)
    else if (level === 'warn') logger.warn(message, meta)
    else logger.info(message, meta)
    return res.status(201).json({ ok: true })
  } catch (err) {
    logger.error('Failed to log frontend message', { err: err.message })
    return res.status(500).json({ message: 'Failed to log' })
  }
})

export default router
