import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import morgan from 'morgan'
import logger from './utils/logger.js'
import authRoutes from './routes/auth.js'
import itemsRoutes from './routes/items.js'
import errorHandler from './middleware/errorHandler.js'
import logsRoutes from './routes/logs.js'

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }))

// HTTP request logging
app.use(morgan('combined', { stream: logger.stream }))

app.use('/api/auth', authRoutes)
app.use('/api/items', itemsRoutes)
app.use('/api/logs', logsRoutes)

app.use((req, res) => res.status(404).json({ message: 'Not Found' }))
app.use(errorHandler)

export default app
