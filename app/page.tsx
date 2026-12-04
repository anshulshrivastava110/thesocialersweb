"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { AUTH_ENABLED } from "@/lib/features"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ShopSection from "@/components/shop-section"
import LearnSection from "@/components/learn-section"
import WhyUsSection from "@/components/why-us-section"
import TestimonialsSection from "@/components/testimonials-section"
import PricingSection from "@/components/pricing-section"
import Footer from "@/components/footer"
import LoginModal from "@/components/login-modal"
import FloatingCart from "@/components/floating-cart"
import AIChatbot from "@/components/ai-chatbot"
import DemoModal from "@/components/demo-modal"

export default function HomePage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [loginStep, setLoginStep] = useState<"auth" | "business">("auth")
  const [loginTab, setLoginTab] = useState<"login" | "signup">("login")
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isDemoOpen, setIsDemoOpen] = useState(false)
  const { user, isLoading } = useAuth()
  const openLogin = (tab: "login" | "signup" = "login") => {
    setLoginStep("auth")
    setLoginTab(tab)
    setIsLoginOpen(true)
  }
  const openBusinessDetails = () => {
    setLoginStep("business")
    setIsLoginOpen(true)
  }

  // Links from other pages: /?login=1 opens login, /?profile=1 opens business details.
  useEffect(() => {
    if (!AUTH_ENABLED || isLoading) return
    const params = new URLSearchParams(window.location.search)
    if (params.has("profile")) {
      if (user) openBusinessDetails()
      else openLogin()
    } else if (params.has("login") && !user) {
      openLogin()
    } else {
      return
    }
    window.history.replaceState(null, "", "/")
  }, [isLoading]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
        <div className="min-h-screen bg-white">
          <Navbar
            onLoginClick={() => openLogin()}
            onCartClick={() => setIsCartOpen(true)}
            onBusinessClick={openBusinessDetails}
          />

          <main className="pt-16">
            <HeroSection
              onGetStarted={() => (AUTH_ENABLED ? openLogin("signup") : (window.location.href = "/contact"))} onWatchDemo={() => setIsDemoOpen(true)} />
            <AboutSection />
            <ShopSection />
            <LearnSection />
            <WhyUsSection />
            <div id="testimonials">
              <TestimonialsSection />
            </div>
            <PricingSection />
          </main>

          <Footer />

          <FloatingCart isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
          <AIChatbot />
          <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
          {AUTH_ENABLED && (
            <LoginModal
              isOpen={isLoginOpen}
              initialStep={loginStep}
              initialTab={loginTab}
              onClose={() => setIsLoginOpen(false)}
            />
          )}
        </div>
  )
}
