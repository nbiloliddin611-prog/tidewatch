"use client"

import { Megaphone, AlertTriangle, TrendingUp, Clock, ChevronRight } from "lucide-react"

const newsItems = [
  {
    id: 1,
    type: "update" as const,
    title: "Leopard Value Surge After Update 24",
    excerpt: "The latest game update has significantly increased demand for Leopard fruit, pushing values up by 12% this week.",
    date: "2 hours ago",
    category: "Value Update",
  },
  {
    id: 2,
    type: "alert" as const,
    title: "Scam Warning: Fake Trade Bots",
    excerpt: "Be aware of Discord bots claiming to offer 'free' fruit trades. Multiple users have reported losing valuable fruits to these scams.",
    date: "5 hours ago",
    category: "Scam Alert",
  },
  {
    id: 3,
    type: "news" as const,
    title: "New Fruit 'Kitsune' Coming Soon",
    excerpt: "Leaks suggest a new mythical fruit is being added in the next major update. Expected to have high initial demand.",
    date: "1 day ago",
    category: "Game News",
  },
  {
    id: 4,
    type: "update" as const,
    title: "Dough Awakening Changes",
    excerpt: "Awakened Dough values have stabilized after last week's combat changes. Current value reflects new meta positioning.",
    date: "2 days ago",
    category: "Value Update",
  },
  {
    id: 5,
    type: "news" as const,
    title: "TideWatch Discord Reaches 50K Members",
    excerpt: "Our community continues to grow! Thank you to all traders for making TideWatch the most trusted value resource.",
    date: "3 days ago",
    category: "Community",
  },
  {
    id: 6,
    type: "alert" as const,
    title: "Value Manipulation Detected",
    excerpt: "We've identified coordinated attempts to manipulate Buddha values. Our moderators have adjusted accordingly.",
    date: "4 days ago",
    category: "Mod Notice",
  },
]

const typeStyles = {
  update: {
    icon: TrendingUp,
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    border: "border-green-200",
  },
  alert: {
    icon: AlertTriangle,
    bg: "bg-red-50",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    border: "border-red-200",
  },
  news: {
    icon: Megaphone,
    bg: "bg-ocean-pale",
    iconBg: "bg-ocean-mist",
    iconColor: "text-ocean-surface",
    border: "border-ocean-light/30",
  },
}

export function NewsView() {
  return (
    <div className="min-h-screen bg-foam pt-16">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-ocean-deep text-gold px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase mb-4">
            <Megaphone className="w-4 h-4" /> News & Updates
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ocean-deep mb-3">
            Stay Informed
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Game updates, value changes, scam alerts, and community news
          </p>
        </div>

        {/* Featured Alert */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 md:p-8 text-white mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
                Active Scam Alert
              </p>
              <h2 className="font-serif text-xl font-bold mb-2">
                Fake Trade Bots on Discord
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Be aware of Discord bots claiming to offer &quot;free&quot; fruit trades. Never send fruits first to unknown users. Always verify trades through official TideWatch channels.
              </p>
            </div>
          </div>
        </div>

        {/* News List */}
        <div className="space-y-4">
          {newsItems.map((item) => {
            const style = typeStyles[item.type]
            const Icon = style.icon

            return (
              <article
                key={item.id}
                className={`${style.bg} rounded-xl p-5 border ${style.border} hover:shadow-md transition-all duration-200 cursor-pointer group`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg ${style.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${style.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {item.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-2 group-hover:text-ocean-surface transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
              </article>
            )
          })}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="bg-white border border-border px-6 py-3 rounded-xl text-sm font-medium text-ocean-surface hover:bg-ocean-mist hover:border-ocean-light/30 transition-colors">
            Load More News
          </button>
        </div>

        {/* Subscribe CTA */}
        <div className="mt-12 bg-ocean-deep rounded-2xl p-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-white mb-3">
            Never Miss an Update
          </h2>
          <p className="text-white/60 mb-6 max-w-md mx-auto">
            Join our Discord to get instant notifications for value changes, scam alerts, and game updates.
          </p>
          <button className="bg-gold hover:bg-gold-light text-ocean-deep font-bold px-6 py-3 rounded-xl transition-colors">
            Join Discord
          </button>
        </div>
      </div>
    </div>
  )
}
