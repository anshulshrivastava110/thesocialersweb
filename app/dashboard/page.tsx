"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Circle, Lightbulb, Loader2, LogOut, Target, Pencil } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import Footer from "@/components/footer"
import { useAuth } from "@/contexts/auth-context"
import { buildMarketingPlan, currentWeekKey } from "@/lib/marketing-plan"
import { AUTH_ENABLED } from "@/lib/features"

const TYPE_STYLES: Record<string, string> = {
  Strategy: "bg-blue-50 text-blue-700",
  Content: "bg-green-50 text-green-700",
  Offer: "bg-orange-50 text-orange-700",
  Setup: "bg-purple-50 text-purple-700",
}

export default function DashboardPage() {
  const { user, isLoading, logout } = useAuth()
  const plan = useMemo(() => (user?.business ? buildMarketingPlan(user.business) : null), [user?.business])

  // Ticked tasks are kept in this browser, per user and per week.
  const storageKey = user ? `socialers-plan:${user.id}:${currentWeekKey()}` : null
  const [done, setDone] = useState<string[]>([])

  useEffect(() => {
    if (!storageKey) return
    try {
      setDone(JSON.parse(localStorage.getItem(storageKey) ?? "[]"))
    } catch {
      setDone([])
    }
  }, [storageKey])

  const toggle = (id: string) => {
    const next = done.includes(id) ? done.filter((d) => d !== id) : [...done, id]
    setDone(next)
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(next))
  }

  const handleLogout = async () => {
    await logout()
    window.location.href = "/"
  }

  const header = (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent"
        >
          THE SOCIALERS
        </Link>
        {user && (
          <button onClick={handleLogout} className="flex items-center text-gray-600 hover:text-red-600 font-medium">
            <LogOut className="h-4 w-4 mr-2" />
            Log out
          </button>
        )}
      </div>
    </header>
  )

  const centered = (content: React.ReactNode) => (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {header}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-8 text-center">{content}</div>
      </main>
    </div>
  )

  if (!AUTH_ENABLED) {
    return centered(
      <>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Dashboard coming soon</h1>
        <p className="text-gray-600 mb-6">
          Personalised weekly marketing plans are launching soon. Get in touch to be one of the first to try it.
        </p>
        <Link
          href="/contact"
          className="inline-block rounded-full bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-semibold text-white"
        >
          Contact us
        </Link>
      </>,
    )
  }

  if (isLoading) {
    return centered(<Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />)
  }

  if (!user) {
    return centered(
      <>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Log in to see your dashboard</h1>
        <p className="text-gray-600 mb-6">Your weekly marketing plan is waiting for you.</p>
        <Link
          href="/?login=1"
          className="inline-block rounded-full bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-semibold text-white"
        >
          Log in or sign up
        </Link>
      </>,
    )
  }

  if (!user.business || !plan) {
    return centered(
      <>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">One step left, {user.name.split(" ")[0]}!</h1>
        <p className="text-gray-600 mb-6">
          Tell us about your business and we&apos;ll build your personalised marketing plan for this week.
        </p>
        <Link
          href="/?profile=1"
          className="inline-block rounded-full bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-semibold text-white"
        >
          Add business details
        </Link>
      </>,
    )
  }

  const completed = plan.tasks.filter((t) => done.includes(t.id)).length
  const percent = Math.round((completed / plan.tasks.length) * 100)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {header}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Hi {user.name.split(" ")[0]}, here&apos;s what we&apos;ll do this week
          </h1>
          <p className="mt-2 text-gray-600">
            Your plan for <span className="font-medium text-gray-900">{user.business.businessName}</span>, built
            from your business details.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Plan */}
          <div className="lg:col-span-2 space-y-6">
            <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 text-sm font-medium opacity-90 mb-2">
                <Target className="h-4 w-4" />
                This week&apos;s focus
              </div>
              <h2 className="text-2xl font-bold mb-2">{plan.focus}</h2>
              <p className="opacity-90 mb-4">{plan.why}</p>
              <p className="text-sm font-semibold bg-white/20 inline-block rounded-full px-3 py-1">
                Goal: {plan.goal}
              </p>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold text-gray-900">Your 7-day plan</h2>
                <span className="text-sm font-medium text-gray-600">
                  {completed}/{plan.tasks.length} done
                </span>
              </div>
              <Progress value={percent} className="mb-6 h-2" />

              <ul className="space-y-3">
                {plan.tasks.map((task) => {
                  const isDone = done.includes(task.id)
                  return (
                    <li key={task.id}>
                      <button
                        onClick={() => toggle(task.id)}
                        aria-pressed={isDone}
                        className={`w-full flex items-start gap-4 rounded-xl border p-4 text-left transition-colors ${
                          isDone ? "border-green-200 bg-green-50/60" : "border-gray-200 hover:border-blue-300"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-green-600" />
                        ) : (
                          <Circle className="mt-0.5 h-6 w-6 flex-shrink-0 text-gray-300" />
                        )}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-gray-900">{task.day}</span>
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${TYPE_STYLES[task.type]}`}>
                              {task.type}
                            </span>
                            <span className="text-xs text-gray-500">{task.channel}</span>
                          </div>
                          <p className={`font-medium ${isDone ? "text-gray-500 line-through" : "text-gray-900"}`}>
                            {task.title}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">{task.detail}</p>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {completed === plan.tasks.length && (
                <p className="mt-6 rounded-xl bg-green-50 p-4 text-center font-medium text-green-700">
                  You finished this week&apos;s plan. Great work! 🔥 A fresh week starts on Monday.
                </p>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                <Lightbulb className="h-5 w-5 text-orange-500" />
                Quick wins
              </h2>
              <ul className="space-y-3">
                {plan.quickWins.map((win) => (
                  <li key={win} className="flex items-start text-sm text-gray-700">
                    <span className="mt-1.5 mr-3 h-2 w-2 flex-shrink-0 rounded-full bg-orange-500" />
                    {win}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Your business</h2>
                <Link href="/?profile=1" className="flex items-center text-sm text-blue-600 hover:underline">
                  <Pencil className="h-3.5 w-3.5 mr-1" />
                  Edit
                </Link>
              </div>
              <dl className="space-y-3 text-sm">
                {[
                  ["Name", user.business.businessName],
                  ["Type", user.business.businessType],
                  ["Account", user.business.accountType === "creator" ? "Creator / personal brand" : "Business owner"],
                  ["Website", user.business.website || (user.business.wantsDomain ? "Wants help getting a domain" : "None yet")],
                  ["Biggest challenge", user.business.challenge],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-gray-500">{label}</dt>
                    <dd className="font-medium text-gray-900 break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
