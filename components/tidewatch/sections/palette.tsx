import { SectionWrapper, Card } from "../ui-components"

const colors = [
  { name: "Ocean Deep", hex: "#0a1628", role: "Primary BG / Text", light: false },
  { name: "Ocean Mid", hex: "#0d2240", role: "Secondary BG", light: false },
  { name: "Ocean Surface", hex: "#1a3a5c", role: "Interactive", light: false },
  { name: "Ocean Light", hex: "#2a5a8c", role: "Accent", light: false },
  { name: "Ocean Pale", hex: "#e8f4fd", role: "Subtle BG", light: true },
  { name: "Ocean Mist", hex: "#f0f8ff", role: "Card BG", light: true },
  { name: "Gold", hex: "#c9a84c", role: "Primary Action", light: false },
  { name: "Gold Light", hex: "#e8c87a", role: "Hover State", light: false },
  { name: "Gold Pale", hex: "#fdf6e3", role: "Highlight BG", light: true },
  { name: "Gold Dark", hex: "#9a7a2e", role: "Active State", light: false },
  { name: "Foam", hex: "#f5fafe", role: "Page BG", light: true },
  { name: "Slate", hex: "#4a6580", role: "Muted Text", light: false },
]

const semanticColors = [
  { name: "Success", hex: "#22c55e", usage: "Fair trades, positive trends" },
  { name: "Warning", hex: "#f97316", usage: "Caution, slight overpay" },
  { name: "Danger", hex: "#ef4444", usage: "Scam alerts, bad trades" },
  { name: "Info", hex: "#3b82f6", usage: "Tips, informational notes" },
]

export function PaletteSection() {
  return (
    <SectionWrapper
      number="09"
      title="Color Palette"
      intro="The 'ocean and gold' palette creates a distinctive brand identity that feels premium yet approachable. Ocean tones convey trust and depth; gold accents signal value and action."
    >
      {/* Main Palette */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Core Palette</h3>
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-10">
        {colors.map((color, idx) => (
          <div key={idx} className="rounded-xl overflow-hidden shadow-[var(--card-shadow)] border border-border">
            <div
              className="h-20"
              style={{ backgroundColor: color.hex }}
            />
            <div className="bg-white p-3">
              <p className="text-xs font-bold text-foreground mb-0.5">{color.name}</p>
              <p className="text-[10px] text-muted-foreground font-mono">{color.hex}</p>
              <p className="text-[9px] text-muted-foreground uppercase tracking-wide mt-1">{color.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Semantic Colors */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Semantic Colors</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {semanticColors.map((color, idx) => (
          <Card key={idx} className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: color.hex }}
              />
              <div>
                <p className="text-xs font-bold text-foreground">{color.name}</p>
                <p className="text-[10px] text-muted-foreground font-mono">{color.hex}</p>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground">{color.usage}</p>
          </Card>
        ))}
      </div>

      {/* Color Usage Guidelines */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Usage Guidelines</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Do</h4>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
              Use Ocean Deep for primary backgrounds and key text
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
              Reserve Gold for primary CTAs and important highlights
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
              Use Foam/Mist for page and card backgrounds
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
              Ensure WCAG AA contrast on all text
            </li>
          </ul>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Don&apos;t</h4>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
              Overuse gold — it loses impact when everywhere
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
              Mix Ocean Light text on Ocean Mist (low contrast)
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
              Use semantic colors for decorative purposes
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
              Introduce new brand colors without approval
            </li>
          </ul>
        </Card>
      </div>
    </SectionWrapper>
  )
}
