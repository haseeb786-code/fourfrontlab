import { jwtVerify } from 'jose'

export const COOKIE_NAME = 'ffl_admin_session_v2'

export interface SessionPayload {
  version: number
  userId: string
  email: string
  name: string
  role: 'admin' | 'superadmin'
}

export function isAdminRole(role: unknown): role is SessionPayload['role'] {
  return role === 'admin' || role === 'superadmin'
}

export function getSessionKey() {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret || secret.trim().length < 32) {
    throw new Error('ADMIN_SESSION_SECRET must be at least 32 characters')
  }
  return new TextEncoder().encode(secret)
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSessionKey(), {
      algorithms: ['HS256'],
      issuer: 'four-front-lab',
      audience: 'admin',
      requiredClaims: ['exp', 'iat'],
    })
    const { version, userId, email, name, role } = payload
    if (typeof version !== 'number' || typeof userId !== 'string' || !userId || typeof email !== 'string'
      || typeof name !== 'string' || !isAdminRole(role)) {
      return null
    }
    return { version, userId, email, name, role }
  } catch {
    return null
  }
}
