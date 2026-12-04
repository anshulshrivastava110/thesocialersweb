// Content for the info pages linked from the footer (served by app/[slug]/page.tsx).

export interface InfoSection {
  heading?: string
  paragraphs?: string[]
  list?: string[]
  table?: { columns: string[]; rows: string[][] }
}

export interface InfoPage {
  title: string
  intro: string
  sections: InfoSection[]
  // Shown above legal pages until they have been reviewed.
  draftNotice?: boolean
}

export const infoPages: Record<string, InfoPage> = {
  features: {
    title: "Features",
    intro:
      "A full-stack marketing automation app that helps businesses grow without needing a marketing agency. Not just service, but smart systems.",
    sections: [
      {
        heading: "Core features",
        list: [
          "AI-Powered Content Studio: captions, creatives and post ideas generated for your brand",
          "Auto Strategy Builder: a custom marketing plan based on your business and goals",
          "Campaign scheduler for WhatsApp, Instagram, Email and SMS",
          "Ready-to-use templates and proven strategies",
          "Marketing dashboard with lead tracking and regular performance tracking",
          "Business Health Checker with a growth score",
          "Local Vendor & Influencer Marketplace",
          "Offers, referrals and a notification system",
          "Chat support and an AI marketing assistant",
          "Product showcase: shooting kits, AI cameras and more",
        ],
      },
      {
        heading: "Why it's different",
        paragraphs: [
          "Typical agencies sell hours of manual work. The Socialers gives you intelligent automation: faster execution than human teams, integrated communication tools, and regular guidance whenever your growth stagnates.",
        ],
      },
      {
        heading: "How we compare",
        table: {
          columns: ["Alternative", "What they offer", "Our advantage"],
          rows: [
            ["Canva", "Templates", "Full automation + scheduling"],
            ["Buffer", "Social scheduling", "Strategy + local targeting"],
            ["Freelance marketers", "Manual work", "Faster, cheaper and automated"],
            ["Influencer platforms", "Reach only", "Tools, guidance and insight"],
          ],
        },
      },
    ],
  },

  roadmap: {
    title: "Roadmap",
    intro: "Where The Socialers is headed, and what we're building next.",
    sections: [
      {
        heading: "Milestones",
        table: {
          columns: ["Timeline", "Goal"],
          rows: [
            ["Week 1–2", "Wireframes + tech stack setup"],
            ["Week 3–4", "MVP development (core features)"],
            ["Week 5–6", "Beta testing with 50 users"],
            ["Week 7–8", "Feedback loop + iteration"],
            ["Month 3", "Soft launch + marketing push"],
            ["Month 4–5", "1K users target + partnerships"],
          ],
        },
      },
      {
        heading: "Coming later",
        list: [
          "Marketing consultancy inside the app",
          "Live campaign results tracking",
          "Strategy recommendations engine",
          "Website development and UI tailored to your business",
          "History, suggestions and recommendations for every campaign",
        ],
      },
    ],
  },

  about: {
    title: "About Us",
    intro: "The marketing is where Strategy Meets Social. Grow Faster. Market Smarter. Turn Clicks into Clients.",
    sections: [
      {
        heading: "The problem we saw",
        paragraphs: [
          "After two years of running a marketing agency, we kept seeing the same thing: good businesses failing to grow because of poor marketing.",
        ],
        list: [
          "Owners lack the time, money or strategic direction for marketing",
          "Many can't afford agencies or don't know which tools and platforms to use",
          "Few know how to use Facebook Ads, Google Ads and other platforms well",
          "Many rely on influencers without understanding the return on investment",
        ],
      },
      {
        heading: "The opportunity",
        list: [
          "63 million MSMEs in India",
          "About 50,000 startups launched every year",
          "Roughly 12,000 fail each year due to poor marketing",
        ],
      },
      {
        heading: "Our team",
        table: {
          columns: ["Name", "Role", "Strength"],
          rows: [
            ["Anshul Shrivastav", "Founder", "Marketing, Automation, Design"],
            ["Hiten Sharma", "Co-Founder", "Business Strategy, Sales"],
            ["Tarun Suthar", "Tech Lead", "App Development, AI Integration"],
          ],
        },
        paragraphs: [
          "Mentored by Vimal Daga Sir and Priti Ma'am. Two years of agency experience, real market insight and strong technical skills: the right mix to solve this problem.",
        ],
      },
    ],
  },

  careers: {
    title: "Careers",
    intro: "We're a small, fast-moving team building marketing automation for India's small businesses.",
    sections: [
      {
        heading: "Who we're looking for",
        list: [
          "Tech collaborators: app development, AI integration, automation (Python, Node.js)",
          "Marketing mentors who have grown brands and want to help MSMEs do the same",
          "Launch and platform partners",
        ],
      },
      {
        heading: "How to apply",
        paragraphs: [
          "There are no formal openings listed right now. If you'd like to work with us, send a short note about yourself and what you'd like to build through our Contact page.",
        ],
      },
    ],
  },

  "press-kit": {
    title: "Press Kit",
    intro: "Everything you need to write about The Socialers.",
    sections: [
      {
        heading: "In one line",
        paragraphs: [
          "The Socialers is an AI-powered marketing automation app that helps MSMEs, creators and startups grow without needing a marketing agency.",
        ],
      },
      {
        heading: "Key facts",
        list: [
          "Founded by Anshul Shrivastav (Founder), Hiten Sharma (Co-Founder) and Tarun Suthar (Tech Lead)",
          "Built on two years of hands-on agency experience",
          "Freemium: core features free, premium automation from ₹199 to ₹999 per month",
          "Integrates WhatsApp, Email, SMS and social media posting",
        ],
      },
      {
        heading: "Brand assets",
        paragraphs: [
          "Download our logo: /socialers-logo.png. For interviews or more assets, reach out through our Contact page.",
        ],
      },
    ],
  },

  blog: {
    title: "Blog",
    intro: "Practical marketing advice for small businesses. Our first posts are on the way.",
    sections: [
      {
        heading: "Coming soon",
        list: [
          "Marketing mistakes you must avoid",
          "Before and after: what changes when a business automates its marketing",
          "How to write a caption that sells",
          "Real business results from our users",
        ],
      },
      {
        paragraphs: ["Subscribe in the footer to get new posts in your inbox."],
      },
    ],
  },

  help: {
    title: "Help Center",
    intro: "Answers to the questions we hear most often.",
    sections: [
      {
        heading: "Is The Socialers free?",
        paragraphs: [
          "Yes, the basic features are free. Premium automation and AI tools cost between ₹199 and ₹999 per month.",
        ],
      },
      {
        heading: "Do I need marketing experience?",
        paragraphs: [
          "No. Tell us about your business and the problems you're facing, and our AI builds a strategy and ready-to-use content for you.",
        ],
      },
      {
        heading: "Which channels can I run campaigns on?",
        paragraphs: ["WhatsApp, Instagram, Email and SMS, all from one campaign scheduler."],
      },
      {
        heading: "Can I talk to a real marketing expert?",
        paragraphs: ["Yes. One-on-one marketing consultancy is available as an add-on at ₹999 per hour."],
      },
      {
        heading: "I still need help",
        paragraphs: [
          "Use the AI assistant in the bottom corner of any page, or write to us through the Contact page.",
        ],
      },
    ],
  },

  community: {
    title: "Community",
    intro: "Learn, compete and grow alongside other business owners and creators.",
    sections: [
      {
        heading: "What you'll find",
        list: [
          "Leaderboards: top marketers in your city, with badges and gift cards",
          "Weekly challenges: make a reel, tag us, and win",
          "Posting streaks that reward consistency",
          "Coins and points for posting, referring and sharing",
        ],
      },
    ],
  },

  webinars: {
    title: "Webinars",
    intro: "Live sessions with our team on the marketing skills that matter most. Schedules will be announced here.",
    sections: [
      {
        heading: "Planned topics",
        list: [
          "Getting started with Facebook and Google Ads",
          "Planning a month of content in one hour",
          "WhatsApp marketing for local businesses",
          "Measuring ROI from influencer campaigns",
        ],
      },
    ],
  },

  referral: {
    title: "Refer & Earn",
    intro: "Grow together. Invite a friend and you both get rewarded.",
    sections: [
      {
        heading: "How it works",
        list: [
          "Get ₹100 credit when you sign up",
          "Invite a friend: you both get ₹100",
          "Refer 5 friends to unlock ₹500 in ad credit",
          "Top 10 referrers each week get shoutouts and gift cards",
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy Policy",
    intro: "How The Socialers collects, uses and protects your information.",
    draftNotice: true,
    sections: [
      {
        heading: "Information we collect",
        list: [
          "Account details such as your name, email address and phone number",
          "Business details you share, such as your business name, domain and goals",
          "Usage data, such as the features you use and the campaigns you run",
        ],
      },
      {
        heading: "How we use it",
        list: [
          "To create your marketing strategies, content and campaigns",
          "To send the notifications and messages you have asked for",
          "To improve our product and support you",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "We do not sell your personal information. We share data only with the service providers needed to run campaigns you request (for example, messaging and email providers) or when required by law.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: ["You can ask us to access, correct or delete your data at any time through our Contact page."],
      },
    ],
  },

  terms: {
    title: "Terms of Service",
    intro: "The rules for using The Socialers.",
    draftNotice: true,
    sections: [
      {
        heading: "Using the service",
        paragraphs: [
          "You must provide accurate information and are responsible for the content and campaigns you publish through The Socialers, including following the rules of each platform you post to.",
        ],
      },
      {
        heading: "Plans and payments",
        paragraphs: [
          "Basic features are free. Paid plans are billed in advance each month and renew until cancelled.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: ["Do not use the service to send spam, mislead customers, or break any law."],
      },
    ],
  },

  cookies: {
    title: "Cookie Policy",
    intro: "How we use cookies on this website.",
    draftNotice: true,
    sections: [
      {
        paragraphs: [
          "We use essential cookies to keep you signed in and remember your cart. We may also use analytics cookies to understand how the site is used. You can block cookies in your browser settings, but some features may stop working.",
        ],
      },
    ],
  },

  refunds: {
    title: "Refund Policy",
    intro: "When and how you can get your money back.",
    draftNotice: true,
    sections: [
      {
        heading: "Subscriptions",
        paragraphs: [
          "You can cancel any time; your plan stays active until the end of the billing period you've paid for.",
        ],
      },
      {
        heading: "Physical products",
        paragraphs: [
          "Kits that arrive damaged or incorrect can be returned. Contact us within 7 days of delivery with your order details.",
        ],
      },
    ],
  },
}
