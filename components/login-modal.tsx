"use client"

import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Mail, Lock, User, Eye, EyeOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import BusinessDetailsForm from "@/components/business-details-form"

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  // "business" opens straight to the business details step (for logged-in users).
  initialStep?: "auth" | "business"
  initialTab?: "login" | "signup"
}

export default function LoginModal({ isOpen, onClose, initialStep = "auth", initialTab = "login" }: LoginModalProps) {
  const router = useRouter()
  const [step, setStep] = useState<"auth" | "business">(initialStep)
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login")
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login, signup } = useAuth()

  // Start fresh each time the modal opens.
  useEffect(() => {
    if (isOpen) {
      setStep(initialStep)
      setActiveTab(initialTab)
      setError(null)
      setFormData({ name: "", email: "", password: "", confirmPassword: "" })
    }
  }, [isOpen, initialStep, initialTab])

  const switchTab = (tab: "login" | "signup") => {
    setActiveTab(tab)
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (activeTab === "signup") {
      if (formData.password.length < 8) {
        setError("Password must be at least 8 characters.")
        return
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.")
        return
      }
    }

    setIsSubmitting(true)
    const result =
      activeTab === "login"
        ? await login(formData.email, formData.password)
        : await signup(formData.name, formData.email, formData.password)
    setIsSubmitting(false)

    if (result.error) {
      setError(result.error)
      return
    }
    // New accounts, and existing ones that skipped it, go on to the business details step.
    if (!result.user?.business) {
      setStep("business")
      return
    }
    onClose()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 text-white p-6">
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                {step === "business" ? (
                  <>
                    <p className="text-sm font-medium opacity-90 mb-1">Step 2 of 2</p>
                    <h2 className="text-2xl font-bold mb-2">Tell us about your business</h2>
                    <p className="opacity-90">We&apos;ll use this to build your personalised marketing plan.</p>
                  </>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold mb-2">Welcome to THE SOCIALERS</h2>
                    <p className="opacity-90">
                      {activeTab === "login" ? "Sign in to your account" : "Create your account"}
                    </p>
                  </>
                )}
              </div>

              {step === "business" ? (
                <div className="p-6">
                  <BusinessDetailsForm
                    onDone={onClose}
                    onSaved={() => {
                      onClose()
                      router.push("/dashboard")
                    }}
                  />
                </div>
              ) : (
              <>
              {/* Tabs */}
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => switchTab("login")}
                  className={`flex-1 py-4 px-6 font-medium transition-colors ${
                    activeTab === "login"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => switchTab("signup")}
                  className={`flex-1 py-4 px-6 font-medium transition-colors ${
                    activeTab === "signup"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form */}
              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {activeTab === "signup" && (
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="pl-10"
                        required
                      />
                    </div>
                  )}

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="pl-10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder={activeTab === "signup" ? "Password (min. 8 characters)" : "Password"}
                      autoComplete={activeTab === "signup" ? "new-password" : "current-password"}
                      value={formData.password}
                      onChange={handleInputChange}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>

                  {activeTab === "signup" && (
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="pl-10"
                        required
                      />
                    </div>
                  )}

                  {error && (
                    <p role="alert" className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 py-3 text-lg font-semibold"
                  >
                    {isSubmitting && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                    {activeTab === "login" ? "Sign In" : "Create Account"}
                  </Button>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center text-sm text-gray-600">
                  {activeTab === "login" ? (
                    <p>
                      Don&apos;t have an account?{" "}
                      <button
                        onClick={() => switchTab("signup")}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        Sign up here
                      </button>
                    </p>
                  ) : (
                    <p>
                      Already have an account?{" "}
                      <button
                        onClick={() => switchTab("login")}
                        className="text-blue-600 hover:underline font-medium"
                      >
                        Sign in here
                      </button>
                    </p>
                  )}
                </div>

                <div className="mt-4 text-xs text-gray-500 text-center">
                  By continuing, you agree to our{" "}
                  <Link href="/terms" target="_blank" className="text-blue-600 hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" target="_blank" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </Link>
                </div>
              </div>
              </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
