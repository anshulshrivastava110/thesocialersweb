"use client"

import { useState, type FormEvent } from "react"
import { Briefcase, Globe, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useAuth, type BusinessProfile } from "@/contexts/auth-context"
import { ACCOUNT_TYPES, BUSINESS_TYPES, MARKETING_CHALLENGES } from "@/lib/business-options"

interface BusinessDetailsFormProps {
  // Called when the user skips.
  onDone: () => void
  // Called after the details are saved; defaults to onDone.
  onSaved?: () => void
}

const selectClass =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

export default function BusinessDetailsForm({ onDone, onSaved }: BusinessDetailsFormProps) {
  const { user, saveBusiness } = useAuth()
  const existing = user?.business

  const [form, setForm] = useState<BusinessProfile>({
    accountType: existing?.accountType ?? "business",
    businessName: existing?.businessName ?? "",
    businessType: existing?.businessType ?? "",
    website: existing?.website ?? "",
    wantsDomain: existing?.wantsDomain ?? false,
    description: existing?.description ?? "",
    challenge: existing?.challenge ?? "",
  })
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const update = <K extends keyof BusinessProfile>(key: K, value: BusinessProfile[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (form.description.trim().length < 20) {
      setError("Please tell us a little more about your business (at least 20 characters).")
      return
    }
    setIsSaving(true)
    const result = await saveBusiness(form)
    setIsSaving(false)
    if (result.error) {
      setError(result.error)
      return
    }
    ;(onSaved ?? onDone)()
  }

  const isCreator = form.accountType === "creator"

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Account type */}
      <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
        {ACCOUNT_TYPES.map((type) => (
          <button
            key={type.value}
            type="button"
            role="radio"
            aria-checked={form.accountType === type.value}
            onClick={() => update("accountType", type.value)}
            className={`rounded-xl border-2 px-3 py-3 text-sm font-medium transition-colors ${
              form.accountType === type.value
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
        <Input
          required
          placeholder={isCreator ? "Brand / channel name" : "Business name"}
          value={form.businessName}
          onChange={(e) => update("businessName", e.target.value)}
          className="pl-10"
          maxLength={100}
        />
      </div>

      <select
        required
        aria-label="Business type"
        value={form.businessType}
        onChange={(e) => update("businessType", e.target.value)}
        className={`${selectClass} ${form.businessType ? "text-gray-900" : "text-muted-foreground"}`}
      >
        <option value="" disabled>
          What kind of business is it?
        </option>
        {BUSINESS_TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <div>
        <div className="relative">
          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Website or domain (optional)"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
            className="pl-10"
            maxLength={200}
          />
        </div>
        {!form.website.trim() && (
          <label className="mt-2 flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={form.wantsDomain}
              onChange={(e) => update("wantsDomain", e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 accent-blue-600"
            />
            I don&apos;t have a website yet. Help me get a domain.
          </label>
        )}
      </div>

      <div>
        <Textarea
          required
          rows={4}
          maxLength={1000}
          placeholder="Tell us about your business: what you sell, who your customers are, and what's stopping you from growing."
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
        />
        <p className="mt-1 text-right text-xs text-gray-400">{form.description.length}/1000</p>
      </div>

      <select
        required
        aria-label="Biggest marketing challenge"
        value={form.challenge}
        onChange={(e) => update("challenge", e.target.value)}
        className={`${selectClass} ${form.challenge ? "text-gray-900" : "text-muted-foreground"}`}
      >
        <option value="" disabled>
          What&apos;s your biggest marketing challenge?
        </option>
        {MARKETING_CHALLENGES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSaving}
        className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 py-3 text-lg font-semibold"
      >
        {isSaving && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
        Save &amp; see my plan
      </Button>

      <button type="button" onClick={onDone} className="w-full text-sm text-gray-500 hover:text-gray-700">
        Skip for now
      </button>
    </form>
  )
}
