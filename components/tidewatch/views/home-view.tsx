"use client"

import { TrendingUp, Zap, Users, MessageSquare, ArrowRight, Waves } from "lucide-react"
// Fixed path: Step up out of the views folder to find header.tsx
import type { ViewId } from "../header"
import { masterFruitsData } from "@/lib/fruits-data"

// Simplified array without trend metadata strings
const sampleFruits = [
  { name: "Tiger", value: 150000000 },
  { name: "Dragon", value: 4680000000 },
  { name: "Dough", value: 30000000 },
  { name: "Spirit", value: 10000000 },
  { name: "Buddha", value: 10000000 },
  { name: "Venom", value: 20000000 },
  { name: "Control", value: 130000000 },
  { name: "Mammoth", value: 10000000 },
]

function formatValue(value: number): string {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(2)}B`
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(0)}M`
  }
  return value.toLocaleString()
}

interface HomeViewProps {
  onNavigate: (view: ViewId) => void
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="min-h-screen bg-foam pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ocean-deep via-ocean-surface to-ocean-mid overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-16 md:h-24">
            <path
              fill="#F8FAFC"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 relative z-10">
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 text-gold-light text-xs font-bold tracking-[0.15em] uppercase px-4 py-2 rounded-full">
              <Zap className="w-3.5 h-3.5" />
              Live Market Data
            </div>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white font-bold text-center mb-4 text-balance">
            Trade Smarter, Not Harder
          </h1>
          <p className="text-white/60 text-lg md:text-xl text-center max-w-2xl mx-auto mb-10 text-pretty">
            Real-time Blox Fruits values trusted by 50,000+ traders. The most accurate calculator in the game.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button
              onClick={() => onNavigate("calculator")}
              className="bg-gold hover:bg-gold-light text-ocean-deep font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-lg shadow-gold/25"
            >
              Open Calculator
            </button>
            <button
              onClick={() => onNavigate("values")}
              className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-4 rounded-xl text-lg border border-white/20 transition-all duration-200"
            >
              Browse Values
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <span className="font-serif text-3xl md:text-4xl text-gold-light font-bold block">142</span>
              <span className="text-xs text-white/45 uppercase tracking-wider">Fruits Tracked</span>
            </div>
            <div className="text-center">
              <span className="font-serif text-3xl md:text-4xl text-gold-light font-bold block">24/7</span>
              <span className="text-xs text-white/45 uppercase tracking-wider">Live Updates</span>
            </div>
            <div className="text-center">
              <span className="font-serif text-3xl md:text-4xl text-gold-light font-bold block">50K+</span>
              <span className="text-xs text-white/45 uppercase tracking-wider">Active Traders</span>
            </div>
            <div className="text-center">
              <span className="font-serif text-3xl md:text-4xl text-gold-light font-bold block">12</span>
              <span className="text-xs text-white/45 uppercase tracking-wider">Expert Mods</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Values Feed */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-gold-dark mb-1 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5" /> Live Value Feed
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ocean-deep">
              Top Fruits Right Now
            </h2>
          </div>
          <button
            onClick={() => onNavigate("values")}
            className="hidden sm:flex items-center gap-2 text-ocean-surface hover:text-ocean-deep font-medium text-sm transition-colors"
          >
            View All Fruits <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Grid Layout Without Indicator Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {sampleFruits.map((fruit, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate("values")}
              className="bg-white rounded-xl p-4 border border-border shadow-sm hover:shadow-md hover:border-gold/30 transition-all duration-200 group flex flex-col items-start text-left w-full"
            >
              <div className="w-10 h-10 rounded-lg bg-ocean-mist flex items-center justify-center mb-3 group-hover:bg-ocean-pale transition-colors">
                <Waves className="w-5 h-5 text-ocean-surface" />
              </div>
              <p className="font-serif text-sm font-semibold text-ocean-deep mb-1">{fruit.name}</p>
              <p className="text-lg font-bold text-gold-dark">{formatValue(fruit.value)}</p>
            </button>
          ))}
        </div>

        <button
          onClick={() => onNavigate("values")}
          className="sm:hidden flex items-center justify-center gap-2 w-full mt-6 py-3 text-ocean-surface hover:text-ocean-deep font-medium text-sm transition-colors border border-border rounded-lg bg-white"
        >
          View All Fruits <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Features Grid */}
      <section className="bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ocean-deep mb-3">
              Everything You Need to Trade
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              TideWatch gives you the tools, data, and community to make every trade count.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <button
              onClick={() => onNavigate("calculator")}
              className="text-left bg-gradient-to-br from-ocean-deep to-ocean-surface rounded-2xl p-8 text-white group hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Trade Calculator</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                Multi-fruit calculator with instant fairness verdict. Know if you&apos;re winning before you trade.
              </p>
              <span className="inline-flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all">
                Open Calculator <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => onNavigate("values")}
              className="text-left bg-white rounded-2xl p-8 border border-border group hover:shadow-xl hover:border-gold/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-ocean-pale flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7 text-ocean-surface" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ocean-deep mb-2">Live Values</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Real-time values updated 24/7 by our expert moderator team. Always accurate.
              </p>
              <span className="inline-flex items-center gap-2 text-ocean-surface text-sm font-medium group-hover:gap-3 transition-all">
                Browse Values <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => onNavigate("news")}
              className="text-left bg-white rounded-2xl p-8 border border-border group hover:shadow-xl hover:border-gold/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-ocean-pale flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7 text-ocean-surface" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ocean-deep mb-2">News & Updates</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Game updates, value changes, and scam alerts. Stay informed, stay safe.
              </p>
              <span className="inline-flex items-center gap-2 text-ocean-surface text-sm font-medium group-hover:gap-3 transition-all">
                Read News <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-ocean-deep to-ocean-surface rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-gold" />
            </div>
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-white mb-4">
              Join 50,000+ Traders
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              Connect with the largest Blox Fruits trading community. Get help, share tips, and find trade partners.
            </p>
            <a 
              href="https://discord.gg/42Q5qp9n2z" 
              target="_blank" 
              rel="noopener noreferrer"
             className="inline-block bg-gold hover:bg-gold-light text-ocean-deep font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 text-center">
           Join Discord
          </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ocean-deep text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center">
                <Waves className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h1 className="font-serif text-lg font-bold tracking-tight">TideWatch</h1>
                <p className="text-[8px] uppercase tracking-[0.2em] text-gold -mt-0.5">
                  Blox Fruits Trading
                </p>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-white/60">
              <button onClick={() => onNavigate("about")} className="hover:text-white transition-colors">
                About
              </button>
              <button onClick={() => onNavigate("news")} className="hover:text-white transition-colors">
                News
              </button>
              <a href="https://discord.gg/42Q5qp9n2z" className="hover:text-white transition-colors">Discord</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
            <p className="text-xs text-white/40">
              Not affiliated with Roblox or Blox Fruits
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}