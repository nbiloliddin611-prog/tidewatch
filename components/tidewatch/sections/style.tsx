import { SectionWrapper, Card, Tag } from "../ui-components"
import { Layers, Sparkles, Minimize2, Grid3X3 } from "lucide-react"

const styleElements = [
  {
    icon: Layers,
    title: "Layered Depth",
    description: "Cards float above the background with subtle shadows. Creates visual hierarchy without clutter.",
    tag: "ux",
    tagLabel: "Depth",
  },
  {
    icon: Sparkles,
    title: "Refined Accents",
    description: "Gold is used sparingly — only for key actions and highlights. Too much gold loses its premium feel.",
    tag: "data",
    tagLabel: "Accent",
  },
  {
    icon: Minimize2,
    title: "Generous Whitespace",
    description: "Dense data needs breathing room. Padding is generous, margins are consistent, grids align.",
    tag: "ux",
    tagLabel: "Space",
  },
  {
    icon: Grid3X3,
    title: "Structured Grids",
    description: "Content follows a strict 12-column grid. Cards, tables, and forms all align to the same rhythm.",
    tag: "trust",
    tagLabel: "System",
  },
]

const designTokens = [
  { name: "Border Radius", value: "12px (cards), 8px (buttons), 6px (inputs)", usage: "Consistent rounding creates cohesion" },
  { name: "Shadow (rest)", value: "0 2px 20px rgba(10,22,40,0.08)", usage: "Subtle elevation for cards" },
  { name: "Shadow (hover)", value: "0 8px 40px rgba(10,22,40,0.14)", usage: "Lift effect on interaction" },
  { name: "Spacing Scale", value: "4, 8, 12, 16, 24, 32, 48, 64px", usage: "8px base unit system" },
  { name: "Transition", value: "all 0.25s ease", usage: "Smooth, not sluggish" },
]

export function StyleSection() {
  return (
    <SectionWrapper
      number="08"
      title="UI Style Direction"
      intro="TideWatch blends 'light luxury' aesthetics with data-dense functionality. The visual language is clean, confident, and trustworthy — like a premium financial dashboard, not a gaming fan site."
    >
      {/* Style Principles */}
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        {styleElements.map((element, idx) => {
          const Icon = element.icon
          return (
            <Card key={idx}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-ocean-pale flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-ocean-surface" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-1">{element.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">{element.description}</p>
                  <Tag variant={element.tag as "trust" | "data" | "ux"}>{element.tagLabel}</Tag>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Design Tokens Table */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Design Tokens</h3>
      <Card className="p-0 overflow-hidden" hover={false}>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-ocean-deep text-white">
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">Token</th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">Value</th>
              <th className="text-left px-4 py-3 font-serif text-xs font-semibold tracking-wide">Usage</th>
            </tr>
          </thead>
          <tbody>
            {designTokens.map((token, idx) => (
              <tr key={idx} className={idx % 2 === 1 ? "bg-ocean-mist" : "bg-white"}>
                <td className="px-4 py-3 font-semibold text-ocean-deep text-xs">{token.name}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs font-mono">{token.value}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{token.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Visual Metaphor */}
      <div className="mt-8 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Visual Metaphor:</strong> Think &quot;luxury yacht dashboard meets 
          Bloomberg terminal.&quot; Professional, trustworthy, and efficient — but with enough warmth to feel 
          approachable to younger users.
        </p>
      </div>
    </SectionWrapper>
  )
}
