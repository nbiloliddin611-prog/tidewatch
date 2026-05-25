import { SectionWrapper, Card, PriorityPill } from "../ui-components"

const revenueStreams = [
  {
    stream: "Display Advertising",
    description: "Non-intrusive banner ads on high-traffic pages",
    priority: "high",
    notes: "Google AdSense or gaming-focused networks",
  },
  {
    stream: "Affiliate Links",
    description: "Robux/game pass referral partnerships",
    priority: "high",
    notes: "Commission on referred purchases",
  },
  {
    stream: "Premium Tier",
    description: "Ad-free experience, advanced features",
    priority: "medium",
    notes: "Price-sensitive audience; must offer clear value",
  },
  {
    stream: "Discord Server Boost",
    description: "Premium Discord roles with exclusive features",
    priority: "medium",
    notes: "Community-driven, low implementation cost",
  },
  {
    stream: "API Access",
    description: "Paid API for bots and third-party tools",
    priority: "low",
    notes: "Developer audience is small but willing to pay",
  },
  {
    stream: "Sponsored Content",
    description: "Featured fruit guides, trading tips",
    priority: "low",
    notes: "Risk: compromises trust if not clearly labeled",
  },
]

export function MonetizationSection() {
  return (
    <SectionWrapper
      number="13"
      title="Monetization"
      intro="Monetization must never compromise trust. Revenue streams are ranked by implementation priority and risk profile. The core value proposition (accurate values) remains free forever."
    >
      {/* Revenue Streams Table */}
      <Card className="p-0 overflow-hidden mb-8" hover={false}>
        <table className="w-full">
          <thead>
            <tr className="bg-ocean-deep text-white">
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Revenue Stream
              </th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Description
              </th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Priority
              </th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {revenueStreams.map((item, idx) => (
              <tr key={idx} className={idx % 2 === 1 ? "bg-ocean-mist" : "bg-white"}>
                <td className="px-4 py-3 font-semibold text-ocean-deep text-sm">{item.stream}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{item.description}</td>
                <td className="px-4 py-3">
                  <PriorityPill level={item.priority as "high" | "medium" | "low"} />
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{item.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Principles */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Monetization Principles</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Never Paywall Core Features</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Value lookup and basic calculator must always be free. Trust is the product — gating it 
            destroys the value proposition.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Respect the Audience</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Many users are young with limited spending power. Pricing must reflect this reality. 
            $1-5/month max for premium tiers.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Ads Without Annoyance</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            No pop-ups, no autoplay video, no interstitials. Static banners in designated zones only. 
            User experience comes first.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Transparent Partnerships</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            All affiliate links and sponsored content clearly labeled. Undisclosed partnerships 
            destroy trust instantly.
          </p>
        </Card>
      </div>

      {/* Callout */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Revenue Target:</strong> Break-even on hosting costs 
          within 6 months. Profitability is secondary to growth and trust-building in Year 1.
        </p>
      </div>
    </SectionWrapper>
  )
}
