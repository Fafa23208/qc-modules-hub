import crypto from 'crypto'
import { NextRequest } from 'next/server'

const CSRF_SECRET = process.env.CSRF_SECRET || 'default-csrf-secret-change-in-production'
const CSRF_TOKEN_LENGTH = 32

interface CSRFTokenPayload {
  timestamp: number
  randomBytes: string
}

export class CSRFProtection {
  static generateToken(): string {
    const timestamp = Date.now()
    const randomBytes = crypto.randomBytes(CSRF_TOKEN_LENGTH).toString('hex')
    
    const payload: CSRFTokenPayload = {
      timestamp,
      randomBytes,
    }
    
    const payloadString = JSON.stringify(payload)
    const hmac = crypto.createHmac('sha256', CSRF_SECRET)
    hmac.update(payloadString)
    const signature = hmac.digest('hex')
    
    const token = Buffer.from(`${payloadString}.${signature}`).toString('base64')
    return token
  }

  static verifyToken(token: string, maxAge: number = 3600000): boolean { // 1 hour default
    try {
      const decoded = Buffer.from(token, 'base64').toString('utf-8')
      const [payloadString, signature] = decoded.split('.')
      
      if (!payloadString || !signature) {
        return false
      }
      
      // Verify signature
      const hmac = crypto.createHmac('sha256', CSRF_SECRET)
      hmac.update(payloadString)
      const expectedSignature = hmac.digest('hex')
      
      if (!crypto.timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(expectedSignature, 'hex'))) {
        return false
      }
      
      // Parse payload
      const payload: CSRFTokenPayload = JSON.parse(payloadString)
      
      // Check timestamp
      const now = Date.now()
      if (now - payload.timestamp > maxAge) {
        return false
      }
      
      return true
    } catch (error) {
      return false
    }
  }

  static extractTokenFromRequest(request: NextRequest): string | null {
    // Try header first
    const headerToken = request.headers.get('x-csrf-token')
    if (headerToken) {
      return headerToken
    }

    // Try form data or query parameter
    const url = new URL(request.url)
    const queryToken = url.searchParams.get('csrf_token')
    if (queryToken) {
      return queryToken
    }

    return null
  }

  static validateRequest(request: NextRequest): boolean {
    // Skip CSRF protection for safe methods
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
      return true
    }

    // Extract token from request
    const token = this.extractTokenFromRequest(request)
    if (!token) {
      return false
    }

    // Verify token
    return this.verifyToken(token)
  }
}

// Middleware helper for CSRF protection
export function withCSRFProtection(handler: Function) {
  return async (request: NextRequest, ...args: any[]) => {
    if (!CSRFProtection.validateRequest(request)) {
      return new Response(
        JSON.stringify({ error: 'CSRF token missing or invalid' }),
        {
          status: 403,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }

    return handler(request, ...args)
  }
}
