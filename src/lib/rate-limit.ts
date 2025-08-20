import { NextRequest } from 'next/server'

interface RateLimitStore {
  [key: string]: {
    count: number
    resetTime: number
  }
}

class InMemoryRateLimitStore {
  private store: RateLimitStore = {}

  get(key: string): { count: number; resetTime: number } | null {
    const record = this.store[key]
    if (!record || Date.now() > record.resetTime) {
      return null
    }
    return record
  }

  set(key: string, count: number, resetTime: number): void {
    this.store[key] = { count, resetTime }
  }

  increment(key: string, windowMs: number): { count: number; resetTime: number } {
    const now = Date.now()
    const existing = this.get(key)
    
    if (!existing) {
      const resetTime = now + windowMs
      this.set(key, 1, resetTime)
      return { count: 1, resetTime }
    } else {
      const newCount = existing.count + 1
      this.set(key, newCount, existing.resetTime)
      return { count: newCount, resetTime: existing.resetTime }
    }
  }

  // Clean up expired entries periodically
  cleanup(): void {
    const now = Date.now()
    Object.keys(this.store).forEach(key => {
      if (this.store[key].resetTime <= now) {
        delete this.store[key]
      }
    })
  }
}

const store = new InMemoryRateLimitStore()

// Cleanup expired entries every 5 minutes
setInterval(() => store.cleanup(), 5 * 60 * 1000)

export interface RateLimitConfig {
  windowMs: number  // Time window in milliseconds
  maxRequests: number  // Maximum requests per window
  message?: string
  skipSuccessfulRequests?: boolean
  skipFailedRequests?: boolean
}

export interface RateLimitResult {
  success: boolean
  limit: number
  remaining: number
  resetTime: number
  message?: string
}

export function rateLimit(config: RateLimitConfig) {
  return (request: NextRequest, identifier?: string): RateLimitResult => {
    const {
      windowMs = 15 * 60 * 1000, // 15 minutes
      maxRequests = 100,
      message = 'Too many requests, please try again later.',
    } = config

    // Generate identifier from IP address or provided identifier
    const ip = request.ip || 
              request.headers.get('x-forwarded-for')?.split(',')[0] ||
              request.headers.get('x-real-ip') ||
              'unknown'
    
    const key = identifier || `rate_limit:${ip}`
    
    const result = store.increment(key, windowMs)
    
    const success = result.count <= maxRequests
    const remaining = Math.max(0, maxRequests - result.count)

    return {
      success,
      limit: maxRequests,
      remaining,
      resetTime: result.resetTime,
      message: success ? undefined : message,
    }
  }
}

// Pre-configured rate limiters for common use cases
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // 5 login attempts per 15 minutes
  message: 'Too many authentication attempts, please try again later.',
})

export const apiRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 100, // 100 API requests per 15 minutes
  message: 'API rate limit exceeded, please try again later.',
})

export const uploadRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 10, // 10 uploads per hour
  message: 'Upload rate limit exceeded, please try again later.',
})

export const downloadRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 60, // 60 downloads per minute
  message: 'Download rate limit exceeded, please try again later.',
})
