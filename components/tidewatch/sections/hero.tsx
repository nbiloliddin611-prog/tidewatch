import { SectionWrapper, Card } from "../ui-components"
import { Sparkles, TrendingUp, Shield, Zap } from "lucide-react"

const heroVariants = [
  {
    eyebrow: "Live Market Data",
    headline: "Trade Smarter, Not Harder",
    subheadline: "Real-time Blox Fruits values trusted by 50,000+ traders",
    stats: [
      { value: "142", label: "Fruits Tracked" },
      { value: "24/7", label: "Live Updates" },
      { value: "12", label: "Expert Mods" },
    ],
  },
  {
    eyebrow: "Community Trusted",
    headline: "The Ocean&apos;s Economy, Finally Charted",
    subheadline: "Transparent values. Expert moderators. Zero guesswork.",
    stats: [
      { value: "50K+", label: "Active Traders" },
      { value: "99.2%", label: "Accuracy Rate" },
      { value: "< 5m", label: "Update Speed" },
    ],
  },
  {
    eyebrow: "Fair Trade Calculator",
    headline: "Never Get Scammed Again",
    subheadline: "Know the exact value before you trade. Every time.",
    stats: [
      { value: "1M+", label: "Trades Checked" },
      { value: "Real-time", label: "Value Sync" },
      { value: "Free", label: "Forever" },
    ],
  },
]

export function HeroSection() {
  return (
    <SectionWrapper
      number="05"
      title="Hero Section Ideas"
      intro="The hero is the first impression. It must communicate value proposition, build trust, and guide users to action within 5 seconds. Three strategic variants are proposed."
    >
      <div className="space-y-6">
        {heroVariants.map((variant, idx) => (
          <Card key={idx} className="p-0 overflow-hidden" hover={false}>
            <div className="bg-gradient-to-br from-ocean-deep to-ocean-surface p-8 text-center relative overflow-hidden">
              {/* Wave decoration */}
              <div
                className="absolute bottom-0 left-0 right-0 h-6 bg-white"
                style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }}
              />

              {/* Variant Label */}
              <div className="absolute top-4 left-4 bg-white/10 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded">
                Variant {idx + 1}
              </div>

              {/* Badge */}
              <div className="inline-block bg-gold/20 border border-gold/40 text-gold-light text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1 rounded-full mb-4">
                {variant.eyebrow}
              </div>

              {/* Headline */}
              <h3 className="font-serif text-2xl md:text-3xl text-white font-bold mb-2" dangerouslySetInnerHTML={{ __html: variant.headline }} />
              <p className="text-white/60 text-sm italic mb-6 max-w-md mx-auto">
                {variant.subheadline}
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
                {variant.stats.map((stat, statIdx) => (
                  <div key={statIdx} className="text-center">
                    <span className="font-serif text-xl text-gold-light font-bold block">
                      {stat.value}
                    </span>
                    <span className="text-[10px] text-white/45 uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Hero Best Practices */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mt-10 mb-4">Hero Best Practices</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="w-8 h-8 rounded-lg bg-ocean-pale flex items-center justify-center mb-3">
            <Sparkles className="w-4 h-4 text-ocean-surface" />
          </div>
          <h4 className="text-sm font-semibold text-ocean-deep mb-1">Clear Value Prop</h4>
          <p className="text-xs text-muted-foreground">
            Lead with benefit, not feature. &quot;Trade smarter&quot; vs &quot;See values&quot;.
          </p>
        </Card>
        <Card>
          <div className="w-8 h-8 rounded-lg bg-ocean-pale flex items-center justify-center mb-3">
            <TrendingUp className="w-4 h-4 text-ocean-surface" />
          </div>
          <h4 className="text-sm font-semibold text-ocean-deep mb-1">Social Proof</h4>
          <p className="text-xs text-muted-foreground">
            Stats build instant credibility. Show scale, accuracy, speed.
          </p>
        </Card>
        <Card>
          <div className="w-8 h-8 rounded-lg bg-ocean-pale flex items-center justify-center mb-3">
            <Zap className="w-4 h-4 text-ocean-surface" />
          </div>
          <h4 className="text-sm font-semibold text-ocean-deep mb-1">Dual CTAs</h4>
          <p className="text-xs text-muted-foreground">
            Primary (gold) and secondary (ghost) serve different intent levels.
          </p>
        </Card>
        <Card>
          <div className="w-8 h-8 rounded-lg bg-ocean-pale flex items-center justify-center mb-3">
            <Shield className="w-4 h-4 text-ocean-surface" />
          </div>
          <h4 className="text-sm font-semibold text-ocean-deep mb-1">Trust Signals</h4>
          <p className="text-xs text-muted-foreground">
            &quot;Expert moderators&quot; and accuracy rates address scam fears.
          </p>
        </Card>
      </div>
    </SectionWrapper>
  )
}
