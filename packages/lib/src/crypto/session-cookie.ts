import { createHmac, timingSafeEqual } from 'node:crypto'

const COOKIE_NAME_DEV = 'sessionId'
const COOKIE_NAME_PROD = '__Secure-sessionId'

export function getSessionCookieName(isProd: boolean) {
  return isProd ? COOKIE_NAME_PROD : COOKIE_NAME_DEV
}

function sign(value: string, secret: string): string {
  const sig = createHmac('sha256', secret).update(value).digest('base64url')
  return `${value}.${sig}`
}

function unsign(signed: string, secret: string): string | null {
  const lastDot = signed.lastIndexOf('.')
  if (lastDot === -1) return null

  const value = signed.slice(0, lastDot)
  const expected = sign(value, secret)

  try {
    const a = Buffer.from(signed)
    const b = Buffer.from(expected)
    if (a.length !== b.length) return null
    if (!timingSafeEqual(a, b)) return null
    return value
  } catch {
    return null
  }
}

export function buildSessionCookie(
  token: string,
  secret: string,
  expiresAt: Date,
  isProd: boolean,
): string {
  const signed = sign(token, secret)
  const name = getSessionCookieName(isProd)
  const parts = [
    `${name}=${signed}`,
    `Path=/`,
    `Expires=${expiresAt.toUTCString()}`,
    `HttpOnly`,
    `SameSite=Lax`,
  ]
  if (isProd) parts.push('Secure')
  return parts.join('; ')
}

export function clearSessionCookie(isProd: boolean): string {
  const name = getSessionCookieName(isProd)
  const parts = [`${name}=`, `Path=/`, `Expires=Thu, 01 Jan 1970 00:00:00 GMT`, `HttpOnly`, `SameSite=Lax`]
  if (isProd) parts.push('Secure')
  return parts.join('; ')
}

export function parseSessionCookie(cookieHeader: string | null, secret: string, isProd: boolean): string | null {
  if (!cookieHeader) return null

  const name = getSessionCookieName(isProd)
  const cookies = cookieHeader.split(';').map((c) => c.trim())

  for (const cookie of cookies) {
    const eqIdx = cookie.indexOf('=')
    if (eqIdx === -1) continue
    const key = cookie.slice(0, eqIdx).trim()
    const val = cookie.slice(eqIdx + 1).trim()
    if (key === name) return unsign(val, secret)
  }

  return null
}
