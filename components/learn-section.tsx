"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Play, Lock, CheckCircle, Trophy, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export default function LearnSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [userLevel, setUserLevel] = useState(1)
  const [userXP, setUserXP] = useState(250)
  const [completedLessons, setCompletedLessons] = useState([1, 2, 3])

  const lessons = [
    {
      id: 1,
      title: "Marketing Fundamentals",
      duration: "15 min",
      xp: 50,
      level: 1,
      type: "free",
      thumbnail: "/placeholder.svg?height=200&width=300",
      description: "Learn the basics of digital marketing",
    },
    {
      id: 2,
      title: "Social Media Strategy",
      duration: "25 min",
      xp: 75,
      level: 1,
      type: "free",
      thumbnail: "/placeholder.svg?height=200&width=300",
      description: "Build effective social media campaigns",
    },
    {
      id: 3,
      title: "Content Creation Mastery",
      duration: "30 min",
      xp: 100,
      level: 1,
      type: "free",
      thumbnail: "/placeholder.svg?height=200&width=300",
      description: "Create engaging content that converts",
    },
    {
      id: 4,
      title: "AI-Powered Analytics",
      duration: "40 min",
      xp: 150,
      level: 2,
      type: "premium",
      thumbnail: "/placeholder.svg?height=200&width=300",
      description: "Leverage AI for marketing insights",
    },
    {
      id: 5,
      title: "Advanced Automation",
      duration: "45 min",
      xp: 200,
      level: 2,
      type: "premium",
      thumbnail: "/placeholder.svg?height=200&width=300",
      description: "Master marketing automation workflows",
    },
    {
      id: 6,
      title: "Growth Hacking Secrets",
      duration: "35 min",
      xp: 175,
      level: 3,
      type: "premium",
      thumbnail: "/placeholder.svg?height=200&width=300",
      description: "Explosive growth strategies revealed",
    },
  ]

  const badges = [
    { name: "Rookie Marketer", icon: "🎯", unlocked: true },
    { name: "Content Creator", icon: "✍️", unlocked: true },
    { name: "Social Media Pro", icon: "📱", unlocked: true },
    { name: "Analytics Expert", icon: "📊", unlocked: false },
    { name: "Automation Master", icon: "🤖", unlocked: false },
    { name: "Growth Hacker", icon: "🚀", unlocked: false },
  ]

  const levelProgress = ((userXP % 500) / 500) * 100
  const nextLevelXP = 500 - (userXP % 500)

  return (
    <section id="learn" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent">
              Learning Hub
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master marketing with our gamified learning experience
          </p>
        </motion.div>

        {/* User Progress */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-r from-blue-50 via-green-50 to-orange-50 rounded-2xl p-6 mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Level Progress */}
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Level {userLevel}</h3>
              <Progress value={levelProgress} className="mb-2" />
              <p className="text-sm text-gray-600">{nextLevelXP} XP to next level</p>
            </div>

            {/* Total XP */}
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{userXP}</div>
              <p className="text-gray-600">Total Experience Points</p>
            </div>

            {/* Completed Lessons */}
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {completedLessons.length}/{lessons.length}
              </div>
              <p className="text-gray-600">Lessons Completed</p>
            </div>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-center mb-6">Your Badges</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full border-2 ${
                  badge.unlocked
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-300 bg-gray-50 text-gray-400"
                }`}
              >
                <span className="text-xl">{badge.icon}</span>
                <span className="font-medium">{badge.name}</span>
                {badge.unlocked && <CheckCircle className="h-4 w-4" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson, index) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={lesson.thumbnail || "/placeholder.svg"}
                  alt={lesson.title}
                  className="w-full h-48 object-cover"
                />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    {lesson.type === "premium" && !completedLessons.includes(lesson.id) ? (
                      <Lock className="h-8 w-8 text-gray-600" />
                    ) : (
                      <Play className="h-8 w-8 text-blue-600 ml-1" />
                    )}
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  {lesson.type === "premium" && (
                    <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">PREMIUM</span>
                  )}
                  {completedLessons.includes(lesson.id) && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      COMPLETED
                    </span>
                  )}
                </div>

                {/* Level Badge */}
                <div className="absolute top-4 right-4 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  Level {lesson.level}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{lesson.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">{lesson.duration}</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="text-sm font-medium">{lesson.xp} XP</span>
                  </div>
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  disabled={lesson.type === "premium" && !completedLessons.includes(lesson.id)}
                >
                  {completedLessons.includes(lesson.id) ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Completed
                    </>
                  ) : lesson.type === "premium" ? (
                    <>
                      <Lock className="h-4 w-4 mr-2" />
                      Unlock Premium
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Start Lesson
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
