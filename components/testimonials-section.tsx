"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Founder, EcoFriendly Store",
      company: "Mumbai",
      image: "/placeholder.svg?height=100&width=100",
      rating: 5,
      text: "THE SOCIALERS transformed our social media presence completely. Our engagement increased by 400% in just 3 months. The AI-powered content suggestions are incredibly accurate for our Indian audience.",
      results: "400% increase in engagement",
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Digital Marketing Head",
      company: "TechStart Solutions, Bangalore",
      image: "/placeholder.svg?height=100&width=100",
      rating: 5,
      text: "As a startup, we needed cost-effective marketing solutions. THE SOCIALERS not only saved us money but also delivered results we never expected. The automation features are game-changing.",
      results: "60% reduction in marketing costs",
    },
    {
      id: 3,
      name: "Sneha Patel",
      role: "Freelance Content Creator",
      company: "Ahmedabad",
      image: "/placeholder.svg?height=100&width=100",
      rating: 5,
      text: "The learning hub helped me upskill my marketing knowledge. I went from rookie to expert marketer in just 2 months. Now I'm earning 3x more from my freelance work!",
      results: "3x increase in income",
    },
    {
      id: 4,
      name: "Amit Singh",
      role: "MSME Owner",
      company: "Traditional Crafts Co., Delhi",
      image: "/placeholder.svg?height=100&width=100",
      rating: 5,
      text: "Being from a traditional business background, digital marketing seemed overwhelming. THE SOCIALERS made it simple and effective. Our online sales grew by 250% in 6 months.",
      results: "250% growth in online sales",
    },
    {
      id: 5,
      name: "Kavya Reddy",
      role: "E-commerce Entrepreneur",
      company: "Fashion Forward, Hyderabad",
      image: "/placeholder.svg?height=100&width=100",
      rating: 5,
      text: "The influencer matchmaking feature connected us with perfect brand ambassadors. Our brand awareness increased dramatically, and we're now a recognized name in our niche.",
      results: "500% increase in brand awareness",
    },
    {
      id: 6,
      name: "Vikram Joshi",
      role: "Startup Co-founder",
      company: "HealthTech Innovations, Pune",
      image: "/placeholder.svg?height=100&width=100",
      rating: 5,
      text: "THE SOCIALERS' AI chatbot and automation saved us countless hours. We could focus on product development while the platform handled our marketing. Brilliant solution!",
      results: "80% time savings in marketing",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-green-50 to-orange-50">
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
              Success Stories
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from real businesses that have transformed their marketing with THE SOCIALERS
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12"
        >
          <div className="absolute top-8 left-8 text-blue-200">
            <Quote className="h-16 w-16" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current mr-1" />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl text-gray-800 mb-8 leading-relaxed">
              "{testimonials[currentTestimonial].text}"
            </blockquote>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <img
                  src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-semibold text-lg text-gray-900">{testimonials[currentTestimonial].name}</div>
                  <div className="text-gray-600">{testimonials[currentTestimonial].role}</div>
                  <div className="text-sm text-gray-500">{testimonials[currentTestimonial].company}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold text-green-600 mb-1">{testimonials[currentTestimonial].results}</div>
                <div className="text-sm text-gray-500">Key Result</div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-6">
            <Button
              onClick={prevTestimonial}
              variant="outline"
              size="icon"
              className="rounded-full bg-white shadow-lg hover:shadow-xl"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-6">
            <Button
              onClick={nextTestimonial}
              variant="outline"
              size="icon"
              className="rounded-full bg-white shadow-lg hover:shadow-xl"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center space-x-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentTestimonial ? "bg-blue-600" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Additional Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 text-sm leading-relaxed">"{testimonial.text.substring(0, 120)}..."</p>
              <div className="flex items-center">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full mr-3 object-cover"
                />
                <div>
                  <div className="font-medium text-sm text-gray-900">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
