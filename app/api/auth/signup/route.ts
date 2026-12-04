import { NextResponse } from "next/server"
import { createUser, toPublicUser } from "@/lib/auth/users"
import { setSession } from "@/lib/auth/session"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const name = typeof body?.name === "string" ? body.name.trim() : ""
  const email = typeof body?.email === "string" ? body.email.trim() : ""
  const password = typeof body?.password === "string" ? body.password : ""

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 })
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 })
  }

  const user = await createUser(name, email, password)
  if (!user) {
    return NextResponse.json({ error: "An account with this email already exists. Please log in." }, { status: 409 })
  }

  setSession(user.id)
  return NextResponse.json({ user: toPublicUser(user) }, { status: 201 })
}
