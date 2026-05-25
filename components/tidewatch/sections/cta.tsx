import { SectionWrapper, Card } from "../ui-components"

export function CtaSection() {
  return (
    <SectionWrapper
      number="07"
      title="CTA Buttons"
      intro="CTAs are the conversion points. Each button style serves a specific purpose, from primary actions to ghost links. Consistency in styling builds muscle memory for users."
    >
      {/* Button Showcase */}
      <Card className="mb-8" hover={false}>
        <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-6">Button Variants</h4>
        <div className="flex flex-wrap items-center gap-4">
          <button className="bg-ocean-deep text-white font-bold text-sm px-6 py-2.5 rounded-lg">
            Ocean Primary
          </button>
          <button className="bg-gold text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg">
            Gold Primary
          </button>
          <button className="bg-transparent text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg border-2 border-ocean-deep">
            Outline
          </button>
          <button className="bg-transparent text-ocean-surface text-sm px-5 py-2.5 rounded-lg border border-border">
            Ghost
          </button>
          <button className="text-ocean-surface text-sm underline underline-offset-4">
            Text Link
          </button>
        </div>
      </Card>

      {/* Button States */}
      <Card className="mb-8" hover={false}>
        <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-6">Button States</h4>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <button className="w-full bg-gold text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg mb-2">
              Default
            </button>
            <span className="text-[10px] text-muted-foreground">Normal</span>
          </div>
          <div>
            <button className="w-full bg-gold-light text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg mb-2">
              Hovered
            </button>
            <span className="text-[10px] text-muted-foreground">Hover</span>
          </div>
          <div>
            <button className="w-full bg-gold-dark text-white font-bold text-sm px-6 py-2.5 rounded-lg mb-2">
              Pressed
            </button>
            <span className="text-[10px] text-muted-foreground">Active</span>
          </div>
          <div>
            <button className="w-full bg-gold/50 text-ocean-deep/50 font-bold text-sm px-6 py-2.5 rounded-lg mb-2 cursor-not-allowed">
              Disabled
            </button>
            <span className="text-[10px] text-muted-foreground">Disabled</span>
          </div>
        </div>
      </Card>

      {/* CTA Copy Examples */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">CTA Copy Examples</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
            Primary Action
          </p>
          <div className="space-y-2">
            <button className="w-full bg-gold text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg">
              Open Calculator
            </button>
            <button className="w-full bg-gold text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg">
              Check Trade
            </button>
            <button className="w-full bg-gold text-ocean-deep font-bold text-sm px-6 py-2.5 rounded-lg">
              Browse All Fruits
            </button>
          </div>
        </Card>
        <Card>
          <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
            Secondary Action
          </p>
          <div className="space-y-2">
            <button className="w-full bg-ocean-deep text-white font-bold text-sm px-6 py-2.5 rounded-lg">
              Join Discord
            </button>
            <button className="w-full bg-ocean-deep text-white font-bold text-sm px-6 py-2.5 rounded-lg">
              Learn More
            </button>
            <button className="w-full bg-ocean-deep text-white font-bold text-sm px-6 py-2.5 rounded-lg">
              View Methodology
            </button>
          </div>
        </Card>
        <Card>
          <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
            Tertiary Action
          </p>
          <div className="space-y-2">
            <button className="w-full bg-transparent text-ocean-surface text-sm px-5 py-2.5 rounded-lg border border-border">
              See All Updates
            </button>
            <button className="w-full bg-transparent text-ocean-surface text-sm px-5 py-2.5 rounded-lg border border-border">
              Share Trade
            </button>
            <button className="w-full bg-transparent text-ocean-surface text-sm px-5 py-2.5 rounded-lg border border-border">
              Report Issue
            </button>
          </div>
        </Card>
      </div>

      {/* Guidelines */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">CTA Hierarchy:</strong> Gold buttons are reserved for the single 
          most important action on each page. Ocean buttons are for secondary conversions. Ghost buttons are 
          for navigation and low-commitment actions.
        </p>
      </div>
    </SectionWrapper>
  )
}
