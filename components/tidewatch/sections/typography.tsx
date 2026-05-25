import { SectionWrapper, Card } from "../ui-components"

export function TypographySection() {
  return (
    <SectionWrapper
      number="10"
      title="Typography"
      intro="Typography is the backbone of the visual hierarchy. Cinzel provides gravitas for headlines; Lato ensures readability for body text. The pairing feels both premium and functional."
    >
      {/* Font Specimens */}
      <div className="space-y-4 mb-10">
        {/* Cinzel */}
        <Card hover={false}>
          <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground">
              Display Font — Cinzel
            </p>
            <span className="text-[10px] text-muted-foreground font-mono">Google Fonts</span>
          </div>
          <div className="space-y-4">
            <div>
              <p className="font-serif text-4xl font-bold text-ocean-deep mb-1">
                Trade Smarter, Not Harder
              </p>
              <p className="text-[11px] text-muted-foreground italic">
                Used for: Headlines, section titles, fruit names, key statistics
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div>
                <p className="font-serif text-2xl text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Regular 400</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Semibold 600</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Bold 700</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Lato */}
        <Card hover={false}>
          <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground">
              Body Font — Lato
            </p>
            <span className="text-[10px] text-muted-foreground font-mono">Google Fonts</span>
          </div>
          <div className="space-y-4">
            <div>
              <p className="font-sans text-base text-text-secondary leading-relaxed mb-1">
                Real-time Blox Fruits values trusted by 50,000+ traders. Our expert moderator panel 
                maintains accurate pricing through continuous market analysis and community feedback.
              </p>
              <p className="text-[11px] text-muted-foreground italic">
                Used for: Body text, descriptions, labels, UI copy
              </p>
            </div>
            <div className="grid grid-cols-4 gap-4 pt-4 border-t border-border">
              <div>
                <p className="font-sans text-lg font-light text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Light 300</p>
              </div>
              <div>
                <p className="font-sans text-lg text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Regular 400</p>
              </div>
              <div>
                <p className="font-sans text-lg font-bold text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Bold 700</p>
              </div>
              <div>
                <p className="font-sans text-lg italic text-ocean-deep">Aa Bb Cc</p>
                <p className="text-[10px] text-muted-foreground mt-1">Italic 400</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Type Scale */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Type Scale</h3>
      <Card hover={false}>
        <div className="space-y-4">
          <div className="flex items-baseline gap-4 pb-3 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground w-16">48px</span>
            <p className="font-serif text-5xl font-bold text-ocean-deep">Display</p>
          </div>
          <div className="flex items-baseline gap-4 pb-3 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground w-16">36px</span>
            <p className="font-serif text-4xl font-bold text-ocean-deep">Heading 1</p>
          </div>
          <div className="flex items-baseline gap-4 pb-3 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground w-16">28px</span>
            <p className="font-serif text-3xl font-semibold text-ocean-deep">Heading 2</p>
          </div>
          <div className="flex items-baseline gap-4 pb-3 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground w-16">22px</span>
            <p className="font-serif text-2xl font-semibold text-ocean-deep">Heading 3</p>
          </div>
          <div className="flex items-baseline gap-4 pb-3 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground w-16">16px</span>
            <p className="font-sans text-base text-text-secondary">Body Text</p>
          </div>
          <div className="flex items-baseline gap-4 pb-3 border-b border-border">
            <span className="text-[10px] font-mono text-muted-foreground w-16">14px</span>
            <p className="font-sans text-sm text-text-secondary">Small Text</p>
          </div>
          <div className="flex items-baseline gap-4">
            <span className="text-[10px] font-mono text-muted-foreground w-16">12px</span>
            <p className="font-sans text-xs text-muted-foreground">Caption / Label</p>
          </div>
        </div>
      </Card>

      {/* Callout */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Performance Note:</strong> Both fonts are loaded from 
          Google Fonts with display=swap for optimal loading. Only required weights are included 
          to minimize bundle size.
        </p>
      </div>
    </SectionWrapper>
  )
}
