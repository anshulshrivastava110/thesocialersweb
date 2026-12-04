// Rule-based weekly marketing plan built from the business details step.
// Later this can be replaced by an AI-generated plan with the same shape.

import type { BusinessProfile } from "@/contexts/auth-context"

export interface PlanTask {
  id: string
  day: string
  type: "Strategy" | "Content" | "Offer" | "Setup"
  channel: string
  title: string
  detail: string
}

export interface MarketingPlan {
  focus: string
  why: string
  goal: string
  tasks: PlanTask[]
  quickWins: string[]
}

interface TypeProfile {
  primary: string
  secondary: string
  ideas: [string, string, string]
  offer: string
  local: boolean
}

const TYPE_PROFILES: Record<string, TypeProfile> = {
  "Retail / Shop": {
    primary: "Instagram",
    secondary: "WhatsApp Status",
    ideas: [
      "Post a 'New arrivals this week' carousel with prices",
      "Share a behind-the-counter photo introducing you and your team",
      "Make a 15-second reel: 'How to pick the right [product]'",
    ],
    offer: "Send a weekend-only discount to your WhatsApp customer list",
    local: true,
  },
  "Food & Restaurant": {
    primary: "Instagram Reels",
    secondary: "WhatsApp",
    ideas: [
      "Film a 15-second reel of your best-selling dish being made",
      "Post a customer favourite with a 'Tag a friend you'd bring' caption",
      "Share a 'Chef's special of the week' story with a poll",
    ],
    offer: "Sunday is a strong day for F&B: send a 'Sunday family combo' offer on WhatsApp",
    local: true,
  },
  "Salon & Beauty": {
    primary: "Instagram Reels",
    secondary: "WhatsApp",
    ideas: [
      "Post a before/after transformation reel (with the client's permission)",
      "Share a 'Which look should we do next?' story poll",
      "Make a 3-tip carousel: 'How to make your hair colour last longer'",
    ],
    offer: "Offer a 'Bring a friend, both get 15% off' deal for weekday slots",
    local: true,
  },
  "Fitness & Wellness": {
    primary: "Instagram Reels",
    secondary: "WhatsApp",
    ideas: [
      "Film a 30-second 'Exercise of the day' reel",
      "Share a member's progress story (with permission)",
      "Post a myth-busting carousel: '3 fitness myths to stop believing'",
    ],
    offer: "Promote a free trial session for first-timers this week",
    local: true,
  },
  "Education & Coaching": {
    primary: "YouTube Shorts",
    secondary: "LinkedIn",
    ideas: [
      "Record a 60-second lesson answering the most common student question",
      "Share a student success story or result",
      "Post a 'Free resource' carousel and ask people to DM for the full guide",
    ],
    offer: "Run a free 30-minute demo class and collect sign-ups",
    local: false,
  },
  "E-commerce": {
    primary: "Instagram",
    secondary: "Email",
    ideas: [
      "Post a product-in-use reel showing the problem it solves",
      "Share a customer review as a designed post",
      "Make an 'unboxing' reel of your packaging",
    ],
    offer: "Email past customers a 48-hour discount code",
    local: false,
  },
  "Professional Services": {
    primary: "LinkedIn",
    secondary: "WhatsApp",
    ideas: [
      "Write a short LinkedIn post on a mistake your clients often make",
      "Share a client result as a mini case study (with permission)",
      "Post a 'Did you know?' carousel about your field",
    ],
    offer: "Offer a free 15-minute consultation to the first 5 people who reply",
    local: true,
  },
  "Startup / Tech": {
    primary: "LinkedIn",
    secondary: "X (Twitter)",
    ideas: [
      "Post a founder story: why you started and the problem you solve",
      "Share a product demo GIF or short screen recording",
      "Write a 'What we learned this week' build-in-public post",
    ],
    offer: "Offer early-access or a launch discount to the first 50 sign-ups",
    local: false,
  },
  "Content Creator / Influencer": {
    primary: "Instagram Reels",
    secondary: "YouTube Shorts",
    ideas: [
      "Post a reel on the trending audio in your niche",
      "Share a behind-the-scenes look at how you create content",
      "Make a 'Reply to a comment' video answering a follower question",
    ],
    offer: "Prepare a simple media kit and pitch it to 3 brands in your niche",
    local: false,
  },
}

const DEFAULT_PROFILE: TypeProfile = {
  primary: "Instagram",
  secondary: "WhatsApp",
  ideas: [
    "Post a reel introducing what you do in 15 seconds",
    "Share a customer story or review",
    "Post a 3-tip carousel related to your field",
  ],
  offer: "Send a limited-time offer to your existing customers on WhatsApp",
  local: false,
}

interface ChallengeProfile {
  focus: string
  why: string
  goal: string
  tasks: [string, string, string]
}

const CHALLENGES: Record<string, ChallengeProfile> = {
  "Getting more customers or leads": {
    focus: "Lead generation",
    why: "You told us getting more customers is your biggest challenge, so this week is about making it easy for people to reach you and giving them a reason to.",
    goal: "Collect 10 new enquiries this week",
    tasks: [
      "Add a clear 'Message us on WhatsApp' link to your Instagram bio and Google profile",
      "Message 10 past customers and ask for a referral, with a small thank-you reward",
      "Reply to every enquiry within 1 hour and note where each lead came from",
    ],
  },
  "Growing on social media": {
    focus: "Social media growth",
    why: "To grow your following, you need consistency and content people want to share. This week builds that habit.",
    goal: "Post 4 times and gain your first 25 new followers",
    tasks: [
      "Rewrite your bio: who you help, what you offer, and one call-to-action",
      "Spend 15 minutes engaging: comment on 10 accounts in your niche or area",
      "Check which post did best this week and plan two more like it",
    ],
  },
  "Running ads (Facebook / Google)": {
    focus: "Your first profitable ad",
    why: "Ads work best with a small, focused test. This week sets up a low-budget campaign you can learn from.",
    goal: "Launch one test ad with a ₹100/day budget",
    tasks: [
      "Pick your best-performing post and write down who it should reach (age, area, interests)",
      "Boost that post or create a Meta ad with ₹100/day for 3 days",
      "Compare cost per message or click and keep only what's working",
    ],
  },
  "Building a recognisable brand": {
    focus: "Brand consistency",
    why: "A recognisable brand comes from looking and sounding the same everywhere. This week defines and applies your brand basics.",
    goal: "Create your brand kit and use it in every post",
    tasks: [
      "Choose 2 brand colours, 1 font and write a one-line brand promise",
      "Update your profile photo, cover and bio on every platform to match",
      "Create 3 reusable post templates in your brand colours",
    ],
  },
  "No time to do marketing": {
    focus: "Marketing in 20 minutes a day",
    why: "You're short on time, so this plan batches the work and keeps each task small.",
    goal: "Schedule a full week of posts in one sitting",
    tasks: [
      "Block one 45-minute slot this week to create all your posts at once",
      "Schedule the week's posts in advance so they publish automatically",
      "Save 5 quick replies for common customer questions",
    ],
  },
  "Limited marketing budget": {
    focus: "Free and low-cost growth",
    why: "With a small budget, the fastest wins come from free channels and word of mouth.",
    goal: "Get 5 new customers without spending on ads",
    tasks: [
      "Ask your 5 happiest customers for a Google review or testimonial",
      "Partner with one nearby or related business for a shared offer",
      "Share your offer in 3 local or niche WhatsApp/Facebook groups (follow their rules)",
    ],
  },
  "Not sure where to start": {
    focus: "Marketing foundations",
    why: "Starting is the hardest part. This week sets up the basics every business needs before anything else.",
    goal: "Get your online presence set up and post 3 times",
    tasks: [
      "Write down your ideal customer: who they are and what problem you solve for them",
      "Set up or update your Instagram business profile and WhatsApp Business",
      "Note down 10 questions customers ask you: each one is a future post",
    ],
  },
}

const DEFAULT_CHALLENGE: ChallengeProfile = CHALLENGES["Not sure where to start"]

export function buildMarketingPlan(business: BusinessProfile): MarketingPlan {
  const t = TYPE_PROFILES[business.businessType] ?? DEFAULT_PROFILE
  const c = CHALLENGES[business.challenge] ?? DEFAULT_CHALLENGE

  const tasks: PlanTask[] = [
    { id: "mon", day: "Monday", type: "Strategy", channel: "Planning", title: c.tasks[0], detail: c.why },
    {
      id: "tue",
      day: "Tuesday",
      type: "Content",
      channel: t.primary,
      title: t.ideas[0],
      detail: `Post on ${t.primary} in the evening (6–9 pm), when most people are scrolling.`,
    },
    {
      id: "wed",
      day: "Wednesday",
      type: "Strategy",
      channel: "Growth",
      title: c.tasks[1],
      detail: "Small, consistent actions compound. Note down what happens.",
    },
    {
      id: "thu",
      day: "Thursday",
      type: "Content",
      channel: t.secondary,
      title: t.ideas[1],
      detail: `Share it on ${t.secondary} too, so existing customers see it.`,
    },
    {
      id: "fri",
      day: "Friday",
      type: "Strategy",
      channel: "Review",
      title: c.tasks[2],
      detail: "Keep what works, drop what doesn't.",
    },
    {
      id: "sat",
      day: "Saturday",
      type: "Content",
      channel: t.primary,
      title: t.ideas[2],
      detail: "Weekends get high engagement. Reply to every comment within a few hours.",
    },
    {
      id: "sun",
      day: "Sunday",
      type: "Offer",
      channel: "WhatsApp",
      title: t.offer,
      detail: "Keep it short, add a deadline, and include one clear way to respond.",
    },
  ]

  const quickWins: string[] = []
  if (!business.website && business.wantsDomain) {
    quickWins.push(`Claim a domain for ${business.businessName}. We'll help you choose and set it up.`)
  } else if (!business.website) {
    quickWins.push("Create a free one-page link-in-bio site so customers can find all your links in one place.")
  }
  if (t.local) {
    quickWins.push("Set up or update your free Google Business Profile so you show up in local searches and Maps.")
  }
  quickWins.push("Switch to WhatsApp Business and add a greeting message, catalogue and quick replies.")

  return { focus: c.focus, why: c.why, goal: c.goal, tasks, quickWins }
}

// Monday of the current week (local time), used so ticks reset each week.
export function currentWeekKey(date = new Date()) {
  const d = new Date(date)
  const day = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - day)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}
