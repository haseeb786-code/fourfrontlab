import { SignJWT } from 'jose'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'
import { COOKIE_NAME, getSessionKey, isAdminRole, verifySession, type SessionPayload } from '@/lib/session'

export const verifyPassword = bcrypt.compare

export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuer('four-front-lab')
    .setAudience('admin')
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSessionKey())
}

export async function getCurrentAdmin(): Promise<SessionPayload | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  const session = token && await verifySession(token)
  if (!session) return null

  try {
    const user = await prisma.adminUser.findUnique({
      where: { id: session.userId },
      select: { email: true, name: true, role: true, updatedAt: true },
    })
    if (!user || user.updatedAt.getTime() !== session.version || user.email !== session.email || !isAdminRole(user.role)) return null
    return { version: session.version, userId: session.userId, email: user.email, name: user.name, role: user.role }
  } catch (error) {
    console.error('Unable to validate admin session:', error)
    return null
  }
}

export function getSessionCookieOptions() {
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  }
}

export { COOKIE_NAME }
