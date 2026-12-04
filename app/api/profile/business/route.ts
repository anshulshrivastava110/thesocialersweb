import { NextResponse } from "next/server"
import { getSessionUserId } from "@/lib/auth/session"
import { toPublicUser, updateUserBusiness } from "@/lib/auth/users"
import { ACCOUNT_TYPES, BUSINESS_TYPES, MARKETING_CHALLENGES } from "@/lib/business-options"

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "")

export async function PUT(request: Request) {
  const userId = getSessionUserId()
  if (!userId) {
    return NextResponse.json({ error: "Please log in again." }, { status: 401 })
  }

  const body = await request.json().catch(() => null)
  const accountType = str(body?.accountType)
  const businessName = str(body?.businessName)
  const businessType = str(body?.businessType)
  const website = str(body?.website)
  const description = str(body?.description)
  const challenge = str(body?.challenge)
  const wantsDomain = body?.wantsDomain === true

  if (!ACCOUNT_TYPES.some((t) => t.value === accountType)) {
    return NextResponse.json({ error: "Please choose an account type." }, { status: 400 })
  }
  if (businessName.length < 2 || businessName.length > 100) {
    return NextResponse.json({ error: "Please enter your business or brand name." }, { status: 400 })
  }
  if (!(BUSINESS_TYPES as readonly string[]).includes(businessType)) {
    return NextResponse.json({ error: "Please choose your business type." }, { status: 400 })
  }
  if (website.length > 200) {
    return NextResponse.json({ error: "Website address is too long." }, { status: 400 })
  }
  if (description.length < 20 || description.length > 1000) {
    return NextResponse.json(
      { error: "Please describe your business in 20 to 1000 characters." },
      { status: 400 },
    )
  }
  if (!(MARKETING_CHALLENGES as readonly string[]).includes(challenge)) {
    return NextResponse.json({ error: "Please choose your biggest marketing challenge." }, { status: 400 })
  }

  const user = await updateUserBusiness(userId, {
    accountType: accountType as "business" | "creator",
    businessName,
    businessType,
    website,
    wantsDomain: website ? false : wantsDomain,
    description,
    challenge,
    updatedAt: new Date().toISOString(),
  })
  if (!user) {
    return NextResponse.json({ error: "Account not found. Please log in again." }, { status: 404 })
  }

  return NextResponse.json({ user: toPublicUser(user) })
}
