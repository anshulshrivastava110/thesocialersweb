"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Check, Star, Zap, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const plans = [
    {
      name: "Starter",
      icon: Star,
      price: 0,
      period: "Forever Free",
      description: "Perfect for individuals and small startups getting started",
      features: [
        "5 Social Media Templates",
        "Basic AI Content Suggestions",
        "Community Support",
        "Learning Hub Access",
        "1 Brand Profile",
        "Basic Analytics",
      ],
      limitations: ["Limited to 100 posts/month", "Basic templates only", "Community support only"],
      buttonText: "Get Started Free",
      popular: false,
      color: "from-gray-500 to-gray-600",
    },
    {
      name: "Professional",
      icon: Zap,
      price: 999,
      originalPrice: 1999,
      period: "per month",
      description: "Ideal for growing businesses and serious marketers",
      features: [
        "Unlimited Templates & Tools",
        "Advanced AI Automation",
        "Priority Support",
        "Advanced Analytics",
        "5 Brand Profiles",
        "Influencer Matchmaking",
        "Custom Branding",
        "A/B Testing Tools",
        "Social Media Scheduling",
        "Email Marketing Integration",
      ],
      buttonText: "Start 14-Day Free Trial",
      popular: true,
      color: "from-blue-500 to-green-500",
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: 2999,
      originalPrice: 5999,
      period: "per month",
      description: "For agencies and large businesses with advanced needs",
      features: [
        "Everything in Professional",
        "White-label Solutions",
        "Dedicated Account Manager",
        "Custom Integrations",
        "Unlimited Brand Profiles",
        "Advanced Team Management",
        "Custom AI Training",
        "Priority Feature Requests",
        "24/7 Phone Support",
        "Custom Reporting",
        "API Access",
      ],
      buttonText: "Contact Sales",
      popular: false,
      color: "from-purple-500 to-pink-500",
    },
  ]

  const features = [
    "No setup fees",
    "Cancel anytime",
    "30-day money-back guarantee",
    "Free migration support",
    "Regular feature updates",
  ]

  return (
    <section id="pricing" className="py-20 bg-white">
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
              Simple, Transparent Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your business. Start free and upgrade as you grow.
          </p>

          {/* Pricing Toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1 mb-8">
            <button className="px-6 py-2 rounded-full bg-white shadow-sm font-medium text-gray-900">Monthly</button>
            <button className="px-6 py-2 rounded-full font-medium text-gray-600">Yearly (Save 20%)</button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
                plan.popular ? "ring-2 ring-blue-500 scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl mb-4`}
                  >
                    <plan.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>

                  <div className="mb-4">
                    {plan.price === 0 ? (
                      <div className="text-4xl font-bold text-gray-900">Free</div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <span className="text-4xl font-bold text-gray-900">₹{plan.price}</span>
                        {plan.originalPrice && (
                          <span className="text-xl text-gray-500 line-through ml-2">₹{plan.originalPrice}</span>
                        )}
                      </div>
                    )}
                    <div className="text-gray-600 text-sm mt-1">{plan.period}</div>
                  </div>

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                        : "bg-gray-900 hover:bg-gray-800"
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  <div className="text-sm font-semibold text-gray-900 mb-3">What's included:</div>
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}

                  {plan.limitations && (
                    <div className="pt-4 border-t border-gray-200">
                      <div className="text-sm font-semibold text-gray-600 mb-3">Limitations:</div>
                      {plan.limitations.map((limitation, limitIndex) => (
                        <div key={limitIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          <span className="text-gray-600 text-sm">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">All plans include:</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-gray-50 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "Can I change plans anytime?",
                answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
              },
              {
                question: "Is there a free trial?",
                answer: "Yes, we offer a 14-day free trial for all paid plans. No credit card required.",
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, UPI, net banking, and digital wallets.",
              },
              {
                question: "Do you offer refunds?",
                answer: "Yes, we offer a 30-day money-back guarantee if you're not satisfied.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-6">
                <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
