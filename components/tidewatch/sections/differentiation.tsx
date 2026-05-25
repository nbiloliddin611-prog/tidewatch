import { SectionWrapper, Card } from "../ui-components"
import { Check, X, Minus } from "lucide-react"

const competitors = [
  {
    feature: "Real-time value updates",
    tidewatch: true,
    bloxfruits_values: true,
    fruity_wiki: false,
    discord_only: false,
  },
  {
    feature: "Trade calculator",
    tidewatch: true,
    bloxfruits_values: "partial",
    fruity_wiki: false,
    discord_only: false,
  },
  {
    feature: "Multi-fruit trades",
    tidewatch: true,
    bloxfruits_values: false,
    fruity_wiki: false,
    discord_only: false,
  },
  {
    feature: "Fairness verdict",
    tidewatch: true,
    bloxfruits_values: false,
    fruity_wiki: false,
    discord_only: "partial",
  },
  {
    feature: "Demand indicators",
    tidewatch: true,
    bloxfruits_values: true,
    fruity_wiki: false,
    discord_only: true,
  },
  {
    feature: "Value history charts",
    tidewatch: true,
    bloxfruits_values: false,
    fruity_wiki: false,
    discord_only: false,
  },
  {
    feature: "Mobile-optimized",
    tidewatch: true,
    bloxfruits_values: "partial",
    fruity_wiki: "partial",
    discord_only: true,
  },
  {
    feature: "Methodology transparency",
    tidewatch: true,
    bloxfruits_values: false,
    fruity_wiki: false,
    discord_only: "partial",
  },
  {
    feature: "Scam alerts",
    tidewatch: true,
    bloxfruits_values: false,
    fruity_wiki: false,
    discord_only: true,
  },
  {
    feature: "Premium design",
    tidewatch: true,
    bloxfruits_values: false,
    fruity_wiki: false,
    discord_only: false,
  },
]

const differentiators = [
  {
    title: "Trust-First Design",
    description: "Every feature builds trust. Methodology transparency, named moderators, audit trails. Competitors hide their process; we expose ours.",
  },
  {
    title: "Premium Aesthetic",
    description: "Competitors look like 2010 fan wikis. TideWatch looks like a modern fintech dashboard. Design quality signals data quality.",
  },
  {
    title: "Multi-Fruit Calculator",
    description: "Most calculators only handle 1:1 trades. Real trades are complex. Our calculator handles any combination.",
  },
  {
    title: "Fairness Verdict",
    description: "Don't just show numbers — tell users if the trade is good. Reduce cognitive load with clear guidance.",
  },
  {
    title: "Mobile-Native",
    description: "Built for phones first, desktop second. Users check values mid-trade on mobile. We optimize for that reality.",
  },
  {
    title: "Community Integration",
    description: "Deep Discord integration, community sentiment tracking, scam reporting. We're part of the ecosystem, not outside it.",
  },
]

function StatusIcon({ status }: { status: boolean | string }) {
  if (status === true) {
    return <Check className="w-4 h-4 text-green-500" />
  } else if (status === false) {
    return <X className="w-4 h-4 text-red-400" />
  } else {
    return <Minus className="w-4 h-4 text-yellow-500" />
  }
}

export function DifferentiationSection() {
  return (
    <SectionWrapper
      number="16"
      title="Competitive Differentiation"
      intro="The Blox Fruits value space is crowded but mediocre. TideWatch wins through superior UX, trust mechanics, and a premium positioning that signals quality."
    >
      {/* Competitive Matrix */}
      <Card className="p-0 overflow-hidden mb-10" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="bg-ocean-deep text-white">
                <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                  Feature
                </th>
                <th className="text-center px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                  TideWatch
                </th>
                <th className="text-center px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                  BF Values
                </th>
                <th className="text-center px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                  Fruity Wiki
                </th>
                <th className="text-center px-4 py-3 font-serif text-xs font-semibold tracking-wide">
                  Discord Only
                </th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 1 ? "bg-ocean-mist" : "bg-white"}>
                  <td className="px-4 py-3 text-sm text-ocean-deep font-medium">{row.feature}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center">
                      <StatusIcon status={row.tidewatch} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center">
                      <StatusIcon status={row.bloxfruits_values} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center">
                      <StatusIcon status={row.fruity_wiki} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center">
                      <StatusIcon status={row.discord_only} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Key Differentiators */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Key Differentiators</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {differentiators.map((item, idx) => (
          <Card key={idx}>
            <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">{item.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
          </Card>
        ))}
      </div>

      {/* Positioning Statement */}
      <div className="mt-8 bg-ocean-deep rounded-xl p-6 text-center">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold mb-3">
          Positioning Statement
        </p>
        <p className="font-serif text-xl text-white font-semibold leading-relaxed max-w-2xl mx-auto">
          &quot;TideWatch is the Bloomberg Terminal of Blox Fruits trading — trusted data, transparent 
          methodology, premium experience.&quot;
        </p>
      </div>
    </SectionWrapper>
  )
}
