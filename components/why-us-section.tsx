"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Bot, Users, Zap, Shield, TrendingUp, Heart } from "lucide-react"

export default function WhyUsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Bot,
      title: "AI-Powered Automation",
      description: "Advanced AI algorithms that learn from your audience and optimize campaigns automatically.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Users,
      title: "Influencer Matchmaking",
      description: "Connect with the perfect influencers for your brand using our intelligent matching system.",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Zap,
      title: "Lightning Fast Setup",
      description: "Get your marketing campaigns up and running in minutes, not hours or days.",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security to protect your data and campaigns with 99.9% uptime guarantee.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Track performance with detailed analytics and get actionable insights instantly.",
      color: "from-red-500 to-red-600",
    },
    {
      icon: Heart,
      title: "Made for India",
      description: "Built specifically for Indian businesses with local market understanding and support.",
      color: "from-pink-500 to-pink-600",
    },
  ]

  const stats = [
    { number: "10,000+", label: "Active Users", description: "Growing community of marketers" },
    { number: "500%", label: "Average ROI", description: "Return on marketing investment" },
    { number: "24/7", label: "AI Support", description: "Always available assistance" },
    { number: "99.9%", label: "Uptime", description: "Reliable platform performance" },
  ]

  return (
    <section id="why-us" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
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
              Why Choose THE SOCIALERS?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're not just another marketing platform. We're your growth partner, built specifically for the Indian
            market with cutting-edge AI technology.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 text-gray-900">Trusted by Thousands</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join the growing community of successful businesses that have transformed their marketing with THE
              SOCIALERS.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Marketing?</h3>
            <p className="text-xl mb-8 opacity-90">Join thousands of businesses already growing with THE SOCIALERS</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
