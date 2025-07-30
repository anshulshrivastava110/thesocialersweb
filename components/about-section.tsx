"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Users, Zap, Award } from "lucide-react"

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Empowering small businesses with enterprise-level marketing automation tools.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Built by entrepreneurs, for entrepreneurs. We understand your challenges.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Developed in just 72 hours under the guidance of Vimal Daga Sir.",
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Premium tools and templates designed by marketing experts.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent">
              About THE SOCIALERS
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Born from the vision to democratize marketing automation, THE SOCIALERS bridges the gap between
            enterprise-level tools and small business needs. Our platform was conceived and built in an incredible
            72-hour sprint under the mentorship of industry veteran Vimal Daga Sir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-100 to-green-100 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-blue-50 via-green-50 to-orange-50 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-gray-900">Our Story</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                What started as an ambitious 72-hour challenge has evolved into a comprehensive platform serving
                thousands of businesses across India. Under the expert guidance of Vimal Daga Sir, we've created
                something truly special - a platform that understands the unique challenges faced by Indian MSMEs,
                freelancers, and startups.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Built with Indian businesses in mind</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">Affordable, scalable solutions</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  <span className="text-gray-700">AI-powered automation at its core</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-400 via-green-400 to-orange-400 rounded-2xl p-1">
                <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
                      72 Hours
                    </div>
                    <div className="text-gray-600">From Idea to Reality</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
