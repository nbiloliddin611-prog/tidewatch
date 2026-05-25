import { SectionWrapper, Card, MvpBadge } from "../ui-components"
import { TrendingUp, TrendingDown, ArrowRight, Zap, Users, MessageSquare } from "lucide-react"

const sampleFruits = [
  { name: "Leopard", value: "45M", trend: "up", change: "+2.3%" },
  { name: "Dragon", value: "38M", trend: "down", change: "-1.2%" },
  { name: "Dough", value: "28M", trend: "up", change: "+5.1%" },
  { name: "Spirit", value: "22M", trend: "up", change: "+0.8%" },
  { name: "Buddha", value: "18M", trend: "down", change: "-0.5%" },
]

export function HomepageSection() {
  return (
    <SectionWrapper
      number="02"
      title="Homepage Structure"
      intro="The homepage functions as a living market dashboard — not a static landing page. Every scroll zone delivers immediate value to all three user types: the casual player, the active trader, and the market analyst."
    >
      {/* Browser Mockup */}
      <Card className="p-0 overflow-hidden mb-8" hover={false}>
        {/* Browser Bar */}
        <div className="bg-gray-100 border-b border-gray-200 px-4 py-2.5 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 mx-4">
            <div className="bg-white rounded-md px-3 py-1 text-xs text-gray-500 font-mono border border-gray-200 max-w-xs">
              tidewatchgg.com
            </div>
          </div>
        </div>

        {/* Hero Zone */}
        <div className="bg-gradient-to-br from-ocean-deep to-ocean-surface p-8 text-center relative overflow-hidden">
          {/* Wave decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-white" style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }} />
          
          {/* Nav */}
          <div className="flex items-center justify-center gap-6 mb-6 text-xs text-white/60">
            <span className="font-serif text-white font-bold flex items-center gap-1">
              <span className="text-gold-light">⬡</span> TideWatch
            </span>
            <span className="cursor-pointer hover:text-white">Values</span>
            <span className="cursor-pointer hover:text-white">Calculator</span>
            <span className="cursor-pointer hover:text-white">Fruits</span>
            <span className="cursor-pointer hover:text-white">News</span>
          </div>

          {/* Badge */}
          <div className="inline-block bg-gold/20 border border-gold/40 text-gold-light text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1 rounded-full mb-4">
            Live Market Data
          </div>

          {/* Headline */}
          <h3 className="font-serif text-2xl md:text-3xl text-white font-bold mb-2">
            Trade Smarter, Not Harder
          </h3>
          <p className="text-white/60 text-sm italic mb-6 max-w-md mx-auto">
            Real-time Blox Fruits values trusted by 50,000+ traders
          </p>

          {/* CTAs */}
          <div className="flex justify-center gap-3 mb-6">
            <button className="bg-gold text-ocean-deep font-bold text-xs px-5 py-2.5 rounded-md">
              Open Calculator
            </button>
            <button className="bg-white/10 text-white text-xs px-5 py-2.5 rounded-md border border-white/20">
              Browse Values
            </button>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 pb-4">
            <div className="text-center">
              <span className="font-serif text-xl text-gold-light font-bold block">142</span>
              <span className="text-[10px] text-white/45 uppercase tracking-wider">Fruits Tracked</span>
            </div>
            <div className="text-center">
              <span className="font-serif text-xl text-gold-light font-bold block">24/7</span>
              <span className="text-[10px] text-white/45 uppercase tracking-wider">Live Updates</span>
            </div>
            <div className="text-center">
              <span className="font-serif text-xl text-gold-light font-bold block">12</span>
              <span className="text-[10px] text-white/45 uppercase tracking-wider">Expert Mods</span>
            </div>
          </div>
        </div>

        {/* Content Zones */}
        <div className="p-6 bg-foam space-y-4">
          {/* Zone Labels */}
          <div className="border-2 border-dashed border-ocean-light/20 rounded-lg p-4">
            <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-ocean-surface mb-1 flex items-center gap-2">
              <Zap className="w-3 h-3" /> Live Value Feed <MvpBadge />
            </p>
            <p className="text-[11px] text-muted-foreground">
              Scrollable horizontal ticker showing top 20 fruits with sparklines
            </p>
          </div>

          {/* Live Values Preview */}
          <div className="grid grid-cols-5 gap-3">
            {sampleFruits.map((fruit, idx) => (
              <div key={idx} className="bg-white rounded-lg p-3 border border-border">
                <p className="font-serif text-xs font-semibold text-ocean-deep mb-1">{fruit.name}</p>
                <p className="text-sm font-bold text-gold-dark">{fruit.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {fruit.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 text-green-500" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-500" />
                  )}
                  <span className={`text-[10px] font-bold ${fruit.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                    {fruit.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* More Zones */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border-2 border-dashed border-ocean-light/20 rounded-lg p-4">
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-ocean-surface mb-1 flex items-center gap-2">
                <Users className="w-3 h-3" /> Community Pulse
              </p>
              <p className="text-[11px] text-muted-foreground">
                Sentiment meter + trending fruits discussion
              </p>
            </div>
            <div className="border-2 border-dashed border-ocean-light/20 rounded-lg p-4">
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-ocean-surface mb-1 flex items-center gap-2">
                <MessageSquare className="w-3 h-3" /> Discord CTA
              </p>
              <p className="text-[11px] text-muted-foreground">
                Join the community widget with member count
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Zone Explanations */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <div className="w-10 h-10 rounded-lg bg-ocean-pale flex items-center justify-center mb-4">
            <Zap className="w-5 h-5 text-ocean-surface" />
          </div>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Instant Value Access</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Users should find current fruit values within 3 seconds of landing. No clicks required.
          </p>
        </Card>
        <Card>
          <div className="w-10 h-10 rounded-lg bg-ocean-pale flex items-center justify-center mb-4">
            <ArrowRight className="w-5 h-5 text-ocean-surface" />
          </div>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Clear Action Paths</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Every zone has a clear CTA that guides users to deeper functionality without confusion.
          </p>
        </Card>
        <Card>
          <div className="w-10 h-10 rounded-lg bg-ocean-pale flex items-center justify-center mb-4">
            <Users className="w-5 h-5 text-ocean-surface" />
          </div>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Social Proof</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Stats, community pulse, and moderator presence reinforce trust immediately.
          </p>
        </Card>
      </div>
    </SectionWrapper>
  )
}
