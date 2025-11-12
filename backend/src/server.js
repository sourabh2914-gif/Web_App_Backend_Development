import dotenv from 'dotenv'
import app from './app.js'
import mongoose from 'mongoose'
import logger from './utils/logger.js'

dotenv.config()

const PORT = process.env.PORT || 5000

async function start() {
  try {
    logger.info('Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGO_URI)
    logger.info('✅ MongoDB connected')

    const server = app.listen(PORT, () => {
      logger.info(`Server listening on port ${PORT}`)
    })

    // Graceful shutdown
    const shutdown = async (signal) => {
      try {
        logger.info('Received %s - closing server', signal)
        server.close()
        await mongoose.disconnect()
        logger.info('MongoDB disconnected')
        process.exit(0)
      } catch (err) {
        logger.error('Error during shutdown', { err: err.message })
        process.exit(1)
      }
    }

    process.on('SIGINT', () => shutdown('SIGINT'))
    process.on('SIGTERM', () => shutdown('SIGTERM'))

  } catch (error) {
    logger.error('MongoDB connection error', { message: error.message })
    process.exit(1)
  }
}

start()