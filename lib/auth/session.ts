import "server-only"
import { createHmac, timingSafeEqual } from "crypto"
import { cookies } from "next/headers"

export const SESSION_COOKIE = "socialers_session"
const SESSION_DAYS = 7

function getSecret() {
  const secret = process.env.AUTH_SECRET
  if (secret) return secret
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be set in production (a long random string).")
  }
  return "dev-only-insecure-secret-change-me"
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url")
}

// Token format: base64url(JSON payload) + "." + HMAC signature.
function createToken(userId: string) {
  const payload = Buffer.from(
    JSON.stringify({ uid: userId, exp: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000 }),
  ).toString("base64url")
  return `${payload}.${sign(payload)}`
}

function readToken(token: string): string | null {
  const [payload, signature] = token.split(".")
  if (!payload || !signature) return null
  const expected = Buffer.from(sign(payload))
  const actual = Buffer.from(signature)
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null
  try {
    const { uid, exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"))
    return typeof uid === "string" && typeof exp === "number" && exp > Date.now() ? uid : null
  } catch {
    return null
  }
}

export function setSession(userId: string) {
  cookies().set(SESSION_COOKIE, createToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  })
}

export function clearSession() {
  cookies().delete(SESSION_COOKIE)
}

export function getSessionUserId() {
  const token = cookies().get(SESSION_COOKIE)?.value
  return token ? readToken(token) : null
}
