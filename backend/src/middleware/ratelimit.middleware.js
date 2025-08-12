import { ratelimit } from '../config/upstash.js'

export const ratelimiter = async (req, res, next) => {
  try {
    const { success } = await ratelimit.limit(req.ip)

    if (!success) {
      return res.status(429).json({ message: 'Too Many Requests' })
    }

    next()
  } catch (error) {
    console.error('Error applying rate limit:', error)
    res.status(500).json({ error: 'Error applying rate limit' })
    next(error)
  }
}
