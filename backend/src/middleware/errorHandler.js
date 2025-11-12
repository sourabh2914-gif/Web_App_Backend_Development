import logger from '../utils/logger.js'

export default function errorHandler(err, req, res, next) { // eslint-disable-line
  try {
    logger.error(err.message || 'Internal Server Error', { stack: err.stack })
  } catch (e) {
    // fall back
    console.error(err)
  }
  const status = err.status || 500
  const message = err.message || 'Internal Server Error'
  res.status(status).json({ message })
}
