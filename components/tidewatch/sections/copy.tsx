import { SectionWrapper, Card } from "../ui-components"

const copyExamples = [
  {
    context: "Hero Headline",
    headline: "Trade Smarter, Not Harder",
    sub: "Real-time Blox Fruits values trusted by 50,000+ traders",
  },
  {
    context: "Calculator Page",
    headline: "Check Any Trade in Seconds",
    sub: "Add fruits, see fairness, trade with confidence.",
  },
  {
    context: "Trust Page",
    headline: "How We Set Values",
    sub: "Transparent methodology. No hidden agendas. Community-verified.",
  },
  {
    context: "Empty State",
    headline: "No Fruits Added Yet",
    sub: "Search or browse to add fruits to your trade.",
  },
  {
    context: "Error State",
    headline: "Something Went Wrong",
    sub: "We couldn&apos;t load the latest values. Please try again.",
  },
  {
    context: "Scam Alert Banner",
    headline: "Warning: Value Manipulation Detected",
    sub: "Some traders are misquoting Leopard values. Always verify here.",
  },
]

const toneGuidelines = [
  {
    title: "Confident, Not Arrogant",
    description: "We know our data is good. We don&apos;t need to brag about it.",
    example: "✓ \"Trusted by 50K+ traders\" ✗ \"The best trading site ever\"",
  },
  {
    title: "Clear, Not Clever",
    description: "Clarity beats cleverness. Users are here for info, not puns.",
    example: "✓ \"Check trade fairness\" ✗ \"Fruit-ify your trades\"",
  },
  {
    title: "Helpful, Not Pushy",
    description: "Guide users, don&apos;t pressure them. Soft CTAs work better.",
    example: "✓ \"See how it works\" ✗ \"Sign up NOW!\"",
  },
  {
    title: "Respectful of Time",
    description: "Users are mid-trade. Every word must earn its place.",
    example: "✓ \"Add fruit\" ✗ \"Click here to add a fruit to your side\"",
  },
]

export function CopySection() {
  return (
    <SectionWrapper
      number="06"
      title="Headline Copy"
      intro="Copy is UX. Every headline, label, and microcopy element is crafted to reduce cognitive load and build trust. The voice is confident, clear, and community-focused."
    >
      {/* Copy Examples */}
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        {copyExamples.map((example, idx) => (
          <Card key={idx}>
            <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
              {example.context}
            </p>
            <h4
              className="font-serif text-xl font-bold text-ocean-deep mb-1 leading-tight"
              dangerouslySetInnerHTML={{ __html: example.headline }}
            />
            <p
              className="text-sm text-muted-foreground italic"
              dangerouslySetInnerHTML={{ __html: example.sub }}
            />
          </Card>
        ))}
      </div>

      {/* Tone Guidelines */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Voice & Tone Guidelines</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {toneGuidelines.map((guideline, idx) => (
          <Card key={idx}>
            <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">{guideline.title}</h4>
            <p
              className="text-xs text-muted-foreground mb-3 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: guideline.description }}
            />
            <div className="bg-ocean-pale rounded-md p-3">
              <p
                className="text-[11px] text-ocean-surface font-mono"
                dangerouslySetInnerHTML={{ __html: guideline.example }}
              />
            </div>
          </Card>
        ))}
      </div>

      {/* Callout */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Localization Note:</strong> Copy should be easily translatable. 
          Avoid idioms, slang, and culture-specific references. The Blox Fruits community is global.
        </p>
      </div>
    </SectionWrapper>
  )
}
