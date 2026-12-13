import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyPassword, signSession, getSessionCookieOptions } from '@/lib/auth'
import { isAdminRole } from '@/lib/session'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    const { email, password } = body ?? {}

    if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const cleanEmail = email.toLowerCase().trim()
    const user = await prisma.adminUser.findUnique({ where: { email: cleanEmail } })

    if (!user || !isAdminRole(user.role) || password.length < 12 || Buffer.byteLength(password) > 72) {
      return NextResponse.json(
        { error: 'Invalid email or password credentials' },
        { status: 401 }
      )
    }

    const isValid = await verifyPassword(password, user.passwordHash)
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid email or password credentials' },
        { status: 401 }
      )
    }

    const token = await signSession({
      version: user.updatedAt.getTime(),
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    })

    const res = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })

    const cookieOpts = getSessionCookieOptions()
    res.cookies.set(cookieOpts.name, token, cookieOpts)
    return res
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Authentication is temporarily unavailable' },
      { status: 503 }
    )
  }
}
