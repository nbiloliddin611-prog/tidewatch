import { SectionWrapper, Card, MvpBadge } from "../ui-components"
import { Home, Scale, Apple, TrendingUp, Megaphone, Shield } from "lucide-react"

const sitemapData = [
  {
    title: "Homepage — Market Overview Dashboard",
    icon: Home,
    mvp: true,
    children: [
      { label: "Live Value Feed", desc: "Real-time fruit values with trend arrows", mvp: true },
      { label: "Quick Calculator", desc: "2-slot fast trade check widget", mvp: true },
      { label: "Top Movers", desc: "Biggest value shifts in 24h", mvp: false },
      { label: "Bulletin Strip", desc: "Breaking news & update alerts", mvp: true },
      { label: "Community Pulse", desc: "Sentiment meter + trending fruits", mvp: false },
      { label: "Discord CTA", desc: "Join moderation community widget", mvp: false },
    ],
  },
  {
    title: "Trade Calculator",
    icon: Scale,
    mvp: true,
    children: [
      { label: "Multi-Fruit Builder", desc: "Add multiple fruits per side", mvp: true },
      { label: "Fairness Verdict", desc: "Overpay / Fair / Underpay scale", mvp: true },
      { label: "Awakened Toggle", desc: "Modifier for awakened fruit value", mvp: true },
      { label: "Trade History", desc: "Save & share previous calculations", mvp: false },
      { label: "Counter-Offer Helper", desc: "Auto-suggest fair trade additions", mvp: false },
      { label: "Share Card", desc: "Export trade as shareable image", mvp: false },
    ],
  },
  {
    title: "Fruit Database",
    icon: Apple,
    mvp: true,
    children: [
      { label: "All Fruits Index", desc: "Searchable, filterable full list", mvp: true },
      { label: "Fruit Detail Page", desc: "Value, history, stats, demand", mvp: true },
      { label: "Rarity Tiers", desc: "Common → Legendary grouping", mvp: true },
      { label: "Value History Chart", desc: "30/60/90-day sparkline charts", mvp: false },
      { label: "Demand Indicator", desc: "Low / Medium / High / Extreme", mvp: true },
      { label: "Similar Fruits", desc: "Related value-tier comparisons", mvp: false },
    ],
  },
  {
    title: "Market Trends",
    icon: TrendingUp,
    mvp: false,
    children: [
      { label: "Market Overview", desc: "Full market health dashboard", mvp: false },
      { label: "Rising / Falling", desc: "Categorized trend lists", mvp: false },
      { label: "Historical Charts", desc: "Cross-fruit comparison graphs", mvp: false },
      { label: "Update Impact", desc: "Value changes post-game-update", mvp: false },
      { label: "Seasonal Events", desc: "Holiday / event-driven tracking", mvp: false },
    ],
  },
  {
    title: "Bulletin & News",
    icon: Megaphone,
    mvp: true,
    children: [
      { label: "News Feed", desc: "Announcements & value changes", mvp: true },
      { label: "Game Updates", desc: "Official Blox Fruits patch notes", mvp: true },
      { label: "Moderator Notes", desc: "Expert panel commentary", mvp: false },
      { label: "Scam Alerts", desc: "Community-reported fraud warnings", mvp: true },
    ],
  },
  {
    title: "Trust & Safety Infrastructure",
    icon: Shield,
    mvp: false,
    children: [
      { label: "How Values Work", desc: "Methodology transparency page", mvp: true },
      { label: "Moderator Team", desc: "Public panel roster + bios", mvp: true },
      { label: "Dispute Center", desc: "Report incorrect values", mvp: false },
      { label: "Trading Safety Guide", desc: "How to trade without risk", mvp: true },
      { label: "Discord Integration", desc: "Community-gated trading listings", mvp: false },
    ],
  },
]

export function SitemapSection() {
  return (
    <SectionWrapper
      number="01"
      title="Complete Sitemap"
      intro="TideWatch is structured around six primary pillars: live market data, trading tools, fruit knowledge, community, trust infrastructure, and admin management. MVP features are flagged in gold."
    >
      <div className="space-y-5">
        {sitemapData.map((parent, idx) => {
          const Icon = parent.icon
          return (
            <Card key={idx} className="p-0 overflow-hidden" hover={false}>
              <div className="bg-ocean-deep text-white px-5 py-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold/25 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-gold-light" />
                </div>
                <span className="font-serif text-sm font-semibold">{parent.title}</span>
                {parent.mvp && <MvpBadge className="ml-2" />}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {parent.children.map((child, childIdx) => (
                  <div
                    key={childIdx}
                    className="px-4 py-3 border-r border-b border-border last:border-r-0"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-bold text-ocean-surface">{child.label}</p>
                      {child.mvp && <MvpBadge />}
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-snug">{child.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
