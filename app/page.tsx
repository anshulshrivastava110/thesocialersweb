"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export default function HomePage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="h-full w-full bg-[linear-gradient(to_right,#8b5cf6_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf6_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight"
              >
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent">
                  The Socialers
                </span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="text-xl sm:text-2xl lg:text-3xl text-slate-600 font-light tracking-wide"
              >
                Switch Marketing into Branding.
              </motion.p>

              {/* Decorative Elements */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="flex space-x-3"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full shadow-lg"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.3 }}
                  className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full shadow-lg"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.6 }}
                  className="w-3 h-3 bg-gradient-to-r from-orange-500 to-red-400 rounded-full shadow-lg"
                />
              </motion.div>
            </div>

            {/* Right Side - Logo Card */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glowing background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/30 via-green-400/30 to-orange-400/30 rounded-3xl blur-2xl scale-110"></div>

                {/* Logo container card */}
                <div className="relative bg-white/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500">
                  <img
                    src="/socialers-logo-clean.png"
                    alt="The Socialers Logo"
                    className="w-48 sm:w-56 lg:w-64 h-auto brightness-110 contrast-110 saturate-150 hover:saturate-200 transition-all duration-300"
                    style={{
                      filter: "brightness(1.1) contrast(1.1) saturate(1.5) drop-shadow(0 8px 16px rgba(0,0,0,0.1))",
                    }}
                  />

                  {/* Floating accent elements */}
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                    className="absolute -top-3 -right-3 w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full opacity-80 shadow-lg"
                  />

                  <motion.div
                    animate={{
                      rotate: [360, 0],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                      delay: 1,
                    }}
                    className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-r from-orange-500 to-red-400 rounded-full opacity-70 shadow-lg"
                  />

                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                    className="absolute top-4 right-8 w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full opacity-60 shadow-lg"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Description Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="mt-16 text-center"
          >
            <div className="max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal">
                The Socialers is a digital-first brand designed to help small businesses, creators, and startups
                automate their marketing and branding using AI. From strategy to execution, everything is
                streamlined—making it easier for anyone to grow online without needing a full marketing team.
              </p>
            </div>

            {/* Bottom decorative dots */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              className="mt-12 flex justify-center space-x-4"
            >
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full shadow-lg"></div>
              <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full shadow-lg"></div>
              <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-red-400 rounded-full shadow-lg"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent"></div>
    </div>
  )
}
