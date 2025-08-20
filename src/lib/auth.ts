import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient, User, Role } from '@prisma/client'
import { NextRequest } from 'next/server'

const prisma = new PrismaClient()

export interface JWTPayload {
  userId: string
  email: string
  role: Role
  iat?: number
  exp?: number
}

export interface AuthUser {
  id: string
  email: string
  displayName: string | null
  role: Role
  banned: boolean
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-fallback-secret'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12)
  }

  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash)
  }

  static generateToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
  }

  static verifyToken(token: string): JWTPayload {
    try {
      return jwt.verify(token, JWT_SECRET) as JWTPayload
    } catch (error) {
      throw new Error('Invalid token')
    }
  }

  static async authenticate(email: string, password: string): Promise<{ user: AuthUser; token: string } | null> {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (!user || user.banned) {
      return null
    }

    const isValidPassword = await this.verifyPassword(password, user.passwordHash)
    if (!isValidPassword) {
      return null
    }

    const token = this.generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    return {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        banned: user.banned,
      },
      token,
    }
  }

  static async register(email: string, password: string, displayName?: string): Promise<{ user: AuthUser; token: string }> {
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (existingUser) {
      throw new Error('User already exists')
    }

    const passwordHash = await this.hashPassword(password)
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        passwordHash,
        displayName,
        role: Role.VIEWER, // Default role
      },
    })

    const token = this.generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    return {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        banned: user.banned,
      },
      token,
    }
  }

  static async getCurrentUser(token: string): Promise<AuthUser | null> {
    try {
      const payload = this.verifyToken(token)
      const user = await prisma.user.findUnique({
        where: { id: payload.userId },
      })

      if (!user || user.banned) {
        return null
      }

      return {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        banned: user.banned,
      }
    } catch {
      return null
    }
  }

  static extractTokenFromRequest(request: NextRequest): string | null {
    // Try Authorization header first
    const authHeader = request.headers.get('authorization')
    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authHeader.slice(7)
    }

    // Try cookie as fallback
    const tokenCookie = request.cookies.get('auth-token')
    return tokenCookie?.value || null
  }
}

export function requireAuth(minimumRole: Role = Role.VIEWER) {
  return async (request: NextRequest): Promise<AuthUser> => {
    const token = AuthService.extractTokenFromRequest(request)
    
    if (!token) {
      throw new Error('Authentication required')
    }

    const user = await AuthService.getCurrentUser(token)
    if (!user) {
      throw new Error('Invalid authentication')
    }

    // Check role hierarchy: ADMIN > MAINTAINER > CONTRIBUTOR > VIEWER
    const roleHierarchy = {
      [Role.VIEWER]: 0,
      [Role.CONTRIBUTOR]: 1,
      [Role.MAINTAINER]: 2,
      [Role.ADMIN]: 3,
    }

    if (roleHierarchy[user.role] < roleHierarchy[minimumRole]) {
      throw new Error('Insufficient permissions')
    }

    return user
  }
}

export const requireViewer = requireAuth(Role.VIEWER)
export const requireContributor = requireAuth(Role.CONTRIBUTOR)
export const requireMaintainer = requireAuth(Role.MAINTAINER)
export const requireAdmin = requireAuth(Role.ADMIN)
