import { NextResponse } from "next/server"
import { findUserById, toPublicUser } from "@/lib/auth/users"
import { getSessionUserId } from "@/lib/auth/session"

export const dynamic = "force-dynamic"

export async function GET() {
  const userId = getSessionUserId()
  const user = userId ? await findUserById(userId) : null
  return NextResponse.json({ user: user ? toPublicUser(user) : null })
}
