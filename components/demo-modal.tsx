"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BarChart3, CalendarClock, ChevronLeft, ChevronRight, Palette, Sparkles } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

// Paste a YouTube embed link here (e.g. "https://www.youtube.com/embed/VIDEO_ID")
// to show a real video. While it is empty, the animated walkthrough below is shown.
export const DEMO_VIDEO_URL: string = ""

const steps = [
  {
    icon: Sparkles,
    title: "1. Tell us about your brand",
    text: "Share your business, audience and goals. Our AI builds a marketing strategy tailored to you in minutes.",
    color: "from-blue-600 to-cyan-500",
  },
  {
    icon: Palette,
    title: "2. Generate branded content",
    text: "Get ready-to-post creatives, captions and templates that match your brand colours and voice.",
    color: "from-green-600 to-emerald-500",
  },
  {
    icon: CalendarClock,
    title: "3. Schedule & automate",
    text: "Plan a full month of posts and let The Socialers publish them across your channels automatically.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: BarChart3,
    title: "4. Track & grow",
    text: "See what works with simple analytics and AI suggestions to keep growing your reach.",
    color: "from-purple-600 to-blue-600",
  },
]

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [step, setStep] = useState(0)

  // Restart from the first step each time the demo opens, then auto-advance.
  useEffect(() => {
    if (!isOpen) return
    setStep(0)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || DEMO_VIDEO_URL) return
    const timer = setInterval(() => setStep((s) => (s + 1) % steps.length), 4000)
    return () => clearInterval(timer)
  }, [isOpen, step])

  const current = steps[step]
  const Icon = current.icon

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden">
        <DialogTitle className="sr-only">The Socialers demo</DialogTitle>
        <DialogDescription className="sr-only">A quick walkthrough of how The Socialers works.</DialogDescription>

        {DEMO_VIDEO_URL ? (
          <div className="aspect-video w-full bg-black">
            <iframe
              src={`${DEMO_VIDEO_URL}${DEMO_VIDEO_URL.includes("?") ? "&" : "?"}autoplay=1`}
              title="The Socialers demo"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        ) : (
          <div className="p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-6">How The Socialers works</p>

            <div className="min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className={`mb-6 rounded-2xl bg-gradient-to-r ${current.color} p-5 text-white shadow-lg`}>
                    <Icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{current.title}</h3>
                  <p className="text-gray-600 max-w-md leading-relaxed">{current.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setStep((s) => (s - 1 + steps.length) % steps.length)}
                aria-label="Previous step"
                className="rounded-full p-2 text-gray-600 hover:bg-gray-100"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex gap-2">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setStep(i)}
                    aria-label={`Go to step ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === step ? "w-8 bg-gradient-to-r from-blue-600 to-green-600" : "w-2 bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setStep((s) => (s + 1) % steps.length)}
                aria-label="Next step"
                className="rounded-full p-2 text-gray-600 hover:bg-gray-100"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
