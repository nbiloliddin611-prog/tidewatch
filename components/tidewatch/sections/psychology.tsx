import { SectionWrapper, Card } from "../ui-components"

const psychPrinciples = [
  {
    principle: "Loss Aversion",
    application: "Frame calculator results around what users could lose in a bad trade, not just what they gain.",
    example: "\"You're giving away 5M in value\" is more impactful than \"They're getting 5M extra.\"",
  },
  {
    principle: "Social Proof",
    application: "Display user counts, trade volumes, and community activity prominently.",
    example: "\"50,000+ traders trust TideWatch\" creates bandwagon effect.",
  },
  {
    principle: "Authority Bias",
    application: "Highlight moderator expertise and methodology transparency.",
    example: "\"Reviewed by our 12-person expert panel\" builds instant credibility.",
  },
  {
    principle: "Anchoring",
    application: "Show the 'official' TideWatch value first, before any user-submitted alternatives.",
    example: "Users will anchor to the first number they see as the 'real' value.",
  },
  {
    principle: "Scarcity Principle",
    application: "Highlight when demand is high or supply is low for certain fruits.",
    example: "\"High demand - hard to trade for\" creates urgency.",
  },
  {
    principle: "Cognitive Ease",
    application: "Use familiar patterns, clear labels, and predictable interactions.",
    example: "Calculator mirrors in-game trade UI. No learning curve.",
  },
]

export function PsychologySection() {
  return (
    <SectionWrapper
      number="11"
      title="UX Psychology"
      intro="Every design decision is informed by behavioral psychology. Understanding how traders think — their fears, motivations, and biases — helps us build an experience that feels intuitive and trustworthy."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {psychPrinciples.map((item, idx) => (
          <Card key={idx}>
            <h4 className="font-serif text-base font-semibold text-ocean-deep mb-2">
              {item.principle}
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {item.application}
            </p>
            <div className="bg-ocean-pale rounded-lg p-3">
              <p className="text-xs text-ocean-surface italic leading-relaxed">
                {item.example}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Key Insight */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Core Insight:</strong> Blox Fruits traders are inherently 
          suspicious — they&apos;ve likely been scammed before or know someone who has. Every design 
          element should reduce anxiety and build trust, not create pressure.
        </p>
      </div>
    </SectionWrapper>
  )
}
