const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

async function sendLog(level, message, meta) {
  try {
    // Use fetch to avoid circular imports with axios instance
    await fetch(`${BASE}/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level, message, meta }),
    })
  } catch (err) {
    // If sending fails, fallback to console
    if (level === 'error') console.error('[logger] ', message, meta, err)
    else console.log('[logger] ', message, meta, err)
  }
}

export function info(message, meta) { sendLog('info', message, meta) }
export function warn(message, meta) { sendLog('warn', message, meta) }
export function error(message, meta) { sendLog('error', message, meta) }

export default { sendLog, info, warn, error }
