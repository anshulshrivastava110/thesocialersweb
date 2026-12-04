import "server-only"
import { promises as fs } from "fs"
import path from "path"
import { randomBytes, randomUUID, scrypt as scryptCb, timingSafeEqual } from "crypto"
import { promisify } from "util"

const scrypt = promisify(scryptCb) as (password: string, salt: string, keylen: number) => Promise<Buffer>

// Simple JSON-file user store. Fine for local development and a single server;
// swap for MongoDB/Firebase before deploying to serverless hosting (e.g. Vercel),
// where the filesystem is not persistent.
const DATA_FILE = path.join(process.cwd(), "data", "users.json")

export interface BusinessProfile {
  accountType: "business" | "creator"
  businessName: string
  businessType: string
  website: string
  wantsDomain: boolean
  description: string
  challenge: string
  updatedAt: string
}

export interface StoredUser {
  id: string
  name: string
  email: string
  passwordHash: string
  createdAt: string
  business?: BusinessProfile
}

export interface PublicUser {
  id: string
  name: string
  email: string
  business: BusinessProfile | null
}

export const toPublicUser = ({ id, name, email, business }: StoredUser): PublicUser => ({
  id,
  name,
  email,
  business: business ?? null,
})

async function readUsers(): Promise<StoredUser[]> {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, "utf8")) as StoredUser[]
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return []
    throw err
  }
}

async function writeUsers(users: StoredUser[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  const tmp = `${DATA_FILE}.tmp`
  await fs.writeFile(tmp, JSON.stringify(users, null, 2), "utf8")
  await fs.rename(tmp, DATA_FILE)
}

// Serialize writes so two simultaneous signups can't overwrite each other.
let writeQueue: Promise<unknown> = Promise.resolve()

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex")
  const hash = await scrypt(password, salt, 64)
  return `${salt}:${hash.toString("hex")}`
}

async function verifyPassword(password: string, stored: string) {
  const [salt, hashHex] = stored.split(":")
  if (!salt || !hashHex) return false
  const expected = Buffer.from(hashHex, "hex")
  const actual = await scrypt(password, salt, expected.length)
  return timingSafeEqual(actual, expected)
}

export const normalizeEmail = (email: string) => email.trim().toLowerCase()

export async function findUserById(id: string) {
  return (await readUsers()).find((u) => u.id === id) ?? null
}

export async function createUser(name: string, email: string, password: string) {
  const passwordHash = await hashPassword(password)
  const run = writeQueue.then(async () => {
    const users = await readUsers()
    const normalized = normalizeEmail(email)
    if (users.some((u) => u.email === normalized)) return null
    const user: StoredUser = {
      id: randomUUID(),
      name: name.trim(),
      email: normalized,
      passwordHash,
      createdAt: new Date().toISOString(),
    }
    users.push(user)
    await writeUsers(users)
    return user
  })
  writeQueue = run.catch(() => undefined)
  return run
}

export async function updateUserBusiness(id: string, business: BusinessProfile) {
  const run = writeQueue.then(async () => {
    const users = await readUsers()
    const user = users.find((u) => u.id === id)
    if (!user) return null
    user.business = business
    await writeUsers(users)
    return user
  })
  writeQueue = run.catch(() => undefined)
  return run
}

export async function authenticate(email: string, password: string) {
  const user = (await readUsers()).find((u) => u.email === normalizeEmail(email))
  if (!user) {
    // Spend similar time as a real check so response timing doesn't reveal which emails exist.
    await hashPassword(password)
    return null
  }
  return (await verifyPassword(password, user.passwordHash)) ? user : null
}
