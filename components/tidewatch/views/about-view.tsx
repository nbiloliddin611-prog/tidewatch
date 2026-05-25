"use client"

import { Shield, Users, Eye, FileText, CheckCircle, MessageSquare } from "lucide-react"

const moderators = [
  { name: "Captain Tide", role: "Lead Moderator", experience: "3+ years" },
  { name: "FruitMaster", role: "Value Analyst", experience: "2+ years" },
  { name: "OceanGuard", role: "Community Mod", experience: "2+ years" },
  { name: "TradeWatch", role: "Scam Prevention", experience: "1+ year" },
]

const trustPillars = [
  {
    icon: Eye,
    title: "Full Transparency",
    description: "We publish our methodology, show our sources, and explain every value change. No black boxes.",
  },
  {
    icon: Users,
    title: "Expert Panel",
    description: "12 experienced moderators with 20+ combined years of Blox Fruits trading knowledge.",
  },
  {
    icon: Shield,
    title: "Scam Protection",
    description: "Active scam reporting, community alerts, and safety guides to protect every trader.",
  },
  {
    icon: FileText,
    title: "Audit Trail",
    description: "Every value change is logged with reasoning, timestamp, and moderator attribution.",
  },
]

const methodology = [
  {
    step: "01",
    title: "Market Monitoring",
    description: "We monitor Discord servers, trading forums, and in-game markets 24/7 to track real transaction data.",
  },
  {
    step: "02",
    title: "Data Collection",
    description: "Verified trades are logged with screenshots, timestamps, and trader reputation scores.",
  },
  {
    step: "03",
    title: "Panel Review",
    description: "Our moderator panel reviews data weekly to determine consensus values based on actual trades.",
  },
  {
    step: "04",
    title: "Value Publication",
    description: "Updated values are published with change notes explaining what shifted and why.",
  },
]

export function AboutView() {
  return (
    <div className="min-h-screen bg-foam pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-ocean-deep to-ocean-surface text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-gold" />
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
            Trust & Transparency
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            TideWatch is built on a foundation of trust. We believe traders deserve to know exactly how values are determined and who stands behind them.
          </p>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ocean-deep mb-3">
            Our Trust Pillars
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Four principles that guide everything we do
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-xl p-6 border border-border hover:shadow-lg hover:border-gold/30 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-ocean-pale flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-ocean-surface" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-white border-y border-border">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ocean-deep mb-3">
              How We Determine Values
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Our transparent, data-driven methodology
            </p>
          </div>

          <div className="space-y-6">
            {methodology.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-6 bg-ocean-mist rounded-xl p-6"
              >
                <div className="w-14 h-14 rounded-xl bg-gold flex items-center justify-center flex-shrink-0">
                  <span className="font-serif text-xl font-bold text-ocean-deep">
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moderator Team */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ocean-deep mb-3">
            Meet the Team
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Real people with real expertise standing behind every value
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {moderators.map((mod) => (
            <div
              key={mod.name}
              className="bg-white rounded-xl p-5 border border-border text-center hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-ocean-mist flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-ocean-surface" />
              </div>
              <h3 className="font-serif font-semibold text-ocean-deep mb-1">
                {mod.name}
              </h3>
              <p className="text-xs text-gold-dark font-medium mb-1">{mod.role}</p>
              <p className="text-xs text-muted-foreground">{mod.experience}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            + 8 more community moderators
          </p>
        </div>
      </section>

      {/* Safety Guide */}
      <section className="bg-gradient-to-br from-ocean-deep to-ocean-surface text-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">
              Trading Safety Guide
            </h2>
            <p className="text-white/60 max-w-lg mx-auto">
              Follow these rules to trade safely
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Never trade first with strangers",
              "Always verify values on TideWatch before trading",
              "Use middlemen for high-value trades",
              "Report suspicious users immediately",
              "Don't trust 'too good to be true' offers",
              "Screenshot all trade agreements",
            ].map((tip, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-white/10 rounded-xl p-4"
              >
                <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                <p className="text-white/90 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-border text-center">
          <div className="w-14 h-14 rounded-xl bg-ocean-pale flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-7 h-7 text-ocean-surface" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-ocean-deep mb-3">
            Questions or Concerns?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Our team is always available to help. Reach out on Discord or submit a report through our website.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ocean-deep hover:bg-ocean-surface text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Join Discord
            </button>
            <button className="bg-white border border-border hover:bg-ocean-mist text-ocean-deep font-medium px-6 py-3 rounded-xl transition-colors">
              Report an Issue
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
