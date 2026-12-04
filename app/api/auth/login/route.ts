import { NextResponse } from "next/server"
import { authenticate, toPublicUser } from "@/lib/auth/users"
import { setSession } from "@/lib/auth/session"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === "string" ? body.email : ""
  const password = typeof body?.password === "string" ? body.password : ""

  if (!email || !password || password.length > 128) {
    return NextResponse.json({ error: "Please enter your email and password." }, { status: 400 })
  }

  const user = await authenticate(email, password)
  if (!user) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 })
  }

  setSession(user.id)
  return NextResponse.json({ user: toPublicUser(user) })
}
