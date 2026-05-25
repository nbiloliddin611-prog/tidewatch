import { SectionWrapper, Card } from "../ui-components"
import { Shield, Users, BookOpen, AlertTriangle, Eye, MessageSquare } from "lucide-react"

const trustFeatures = [
  {
    icon: Shield,
    title: "Methodology Transparency",
    description: "A dedicated page explaining exactly how values are determined. No black boxes.",
  },
  {
    icon: Users,
    title: "Public Moderator Team",
    description: "Named moderators with bios and credentials. Real people, accountable decisions.",
  },
  {
    icon: BookOpen,
    title: "Value Change Logs",
    description: "Every value change is timestamped with reasoning. Full audit trail.",
  },
  {
    icon: AlertTriangle,
    title: "Scam Alert System",
    description: "Community-reported scam warnings displayed prominently. Protect the community.",
  },
  {
    icon: Eye,
    title: "Dispute Process",
    description: "Clear path to challenge values with evidence. Moderators respond publicly.",
  },
  {
    icon: MessageSquare,
    title: "Discord Integration",
    description: "Active community discussion. Values are debated, not dictated.",
  },
]

export function TrustSection() {
  return (
    <SectionWrapper
      number="12"
      title="Trust Features"
      intro="Trust is the product. In a market plagued by scams and manipulation, TideWatch's competitive advantage is reliability. These features make trust tangible and verifiable."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {trustFeatures.map((feature, idx) => {
          const Icon = feature.icon
          return (
            <Card key={idx} className="border-l-[3px] border-l-gold">
              <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-ocean-deep mb-1">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Trust Hierarchy */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mt-10 mb-4">Trust Hierarchy</h3>
      <Card hover={false}>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-ocean-deep font-bold text-sm">
              1
            </div>
            <div>
              <p className="font-semibold text-ocean-deep">Immediate Trust (0-5 seconds)</p>
              <p className="text-xs text-muted-foreground">
                Professional design, clear branding, visible stats (50K+ users)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-ocean-surface flex items-center justify-center text-white font-bold text-sm">
              2
            </div>
            <div>
              <p className="font-semibold text-ocean-deep">Functional Trust (5-30 seconds)</p>
              <p className="text-xs text-muted-foreground">
                Calculator works as expected, values match expectations, UI is intuitive
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-ocean-light flex items-center justify-center text-white font-bold text-sm">
              3
            </div>
            <div>
              <p className="font-semibold text-ocean-deep">Deep Trust (30+ seconds)</p>
              <p className="text-xs text-muted-foreground">
                Methodology page, moderator bios, value change history, community presence
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Callout */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Trust Maintenance:</strong> Trust is built slowly and lost 
          instantly. A single incorrect value that causes a user to lose a trade could generate viral 
          negative sentiment. Quality control is paramount.
        </p>
      </div>
    </SectionWrapper>
  )
}
