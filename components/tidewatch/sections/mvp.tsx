import { SectionWrapper, Card, MvpBadge } from "../ui-components"

const phases = [
  {
    name: "Phase 1: Foundation",
    timeline: "Weeks 1-4",
    variant: "phase-1",
    items: [
      "Fruit database with values",
      "Basic trade calculator",
      "Responsive homepage",
      "Value methodology page",
      "Mobile-first design",
    ],
  },
  {
    name: "Phase 2: Trust",
    timeline: "Weeks 5-8",
    variant: "phase-2",
    items: [
      "Moderator team page",
      "Value change history",
      "Scam alert system",
      "Trading safety guide",
      "Discord integration",
    ],
  },
  {
    name: "Phase 3: Growth",
    timeline: "Weeks 9-12",
    variant: "phase-3",
    items: [
      "Advanced calculator features",
      "Market trend charts",
      "Community pulse features",
      "API for third-party tools",
      "Monetization (ads)",
    ],
  },
]

const mvpFeatures = [
  { feature: "Fruit Value Lookup", priority: "P0", status: "Must Have" },
  { feature: "Basic Calculator (2-side)", priority: "P0", status: "Must Have" },
  { feature: "Fairness Verdict", priority: "P0", status: "Must Have" },
  { feature: "Mobile Responsive", priority: "P0", status: "Must Have" },
  { feature: "Demand Indicators", priority: "P1", status: "Should Have" },
  { feature: "Awakened Toggle", priority: "P1", status: "Should Have" },
  { feature: "News/Bulletin Feed", priority: "P1", status: "Should Have" },
  { feature: "Value Methodology Page", priority: "P1", status: "Should Have" },
  { feature: "Multi-Fruit Calculator", priority: "P2", status: "Nice to Have" },
  { feature: "Trade History", priority: "P2", status: "Nice to Have" },
  { feature: "Value History Charts", priority: "P2", status: "Nice to Have" },
  { feature: "Share Card Export", priority: "P3", status: "Future" },
]

export function MvpSection() {
  return (
    <SectionWrapper
      number="15"
      title="MVP Prioritization"
      intro="Ship fast, iterate faster. The MVP focuses on the core value loop: look up values, check trade fairness, make better decisions. Everything else is enhancement."
    >
      {/* Roadmap Phases */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {phases.map((phase, idx) => (
          <Card key={idx} className="p-0 overflow-hidden" hover={false}>
            <div
              className={`px-4 py-3 flex items-center justify-between ${
                idx === 0
                  ? "bg-ocean-deep text-white"
                  : idx === 1
                  ? "bg-ocean-surface text-white"
                  : "bg-ocean-light text-white"
              }`}
            >
              <span className="font-serif text-sm font-bold">{phase.name}</span>
              <span className="text-[10px] opacity-70">{phase.timeline}</span>
            </div>
            <div className="p-4">
              {phase.items.map((item, itemIdx) => (
                <div
                  key={itemIdx}
                  className="flex items-center gap-2 py-2 border-b border-border last:border-b-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-xs text-text-secondary">{item}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Feature Priority Matrix */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Feature Priority Matrix</h3>
      <Card className="p-0 overflow-hidden mb-8" hover={false}>
        <table className="w-full">
          <thead>
            <tr className="bg-ocean-deep text-white">
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Feature
              </th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Priority
              </th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {mvpFeatures.map((item, idx) => (
              <tr key={idx} className={idx % 2 === 1 ? "bg-ocean-mist" : "bg-white"}>
                <td className="px-4 py-3 text-sm text-ocean-deep font-medium flex items-center gap-2">
                  {item.feature}
                  {item.priority === "P0" && <MvpBadge />}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.priority === "P0"
                        ? "bg-red-100 text-red-700"
                        : item.priority === "P1"
                        ? "bg-orange-100 text-orange-700"
                        : item.priority === "P2"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.priority}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Success Metrics */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">MVP Success Metrics</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <p className="font-serif text-2xl font-bold text-gold mb-1">1,000</p>
          <p className="text-xs text-muted-foreground">Daily Active Users (Week 4)</p>
        </Card>
        <Card>
          <p className="font-serif text-2xl font-bold text-gold mb-1">50%</p>
          <p className="text-xs text-muted-foreground">Calculator Usage Rate</p>
        </Card>
        <Card>
          <p className="font-serif text-2xl font-bold text-gold mb-1">&lt; 3s</p>
          <p className="text-xs text-muted-foreground">Average Load Time</p>
        </Card>
        <Card>
          <p className="font-serif text-2xl font-bold text-gold mb-1">4.0+</p>
          <p className="text-xs text-muted-foreground">User Satisfaction Score</p>
        </Card>
      </div>
    </SectionWrapper>
  )
}
