import { SectionWrapper, Card, MvpBadge } from "../ui-components"
import { Waves, Bell } from "lucide-react"

const navLinks = [
  { label: "Values", hasHot: false },
  { label: "Calculator", hasHot: false },
  { label: "Fruits", hasHot: false },
  { label: "Trends", hasHot: false },
  { label: "News", hasHot: true },
  { label: "Trust", hasHot: false },
]

export function NavigationSection() {
  return (
    <SectionWrapper
      number="04"
      title="Navigation Structure"
      intro="The navigation system is designed for speed and clarity. Desktop uses a horizontal top-bar with icon-text links; mobile uses a bottom tab bar for thumb-friendly access."
    >
      {/* Desktop Nav Mockup */}
      <Card className="p-0 overflow-hidden mb-6" hover={false}>
        <div className="bg-ocean-deep">
          <div className="flex items-center px-4">
            {/* Brand */}
            <div className="flex items-center gap-2 py-4 pr-6 border-r border-white/10 mr-4">
              <Waves className="w-5 h-5 text-gold" />
              <span className="font-serif text-white font-bold">TideWatch</span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center">
              {navLinks.map((link, idx) => (
                <button
                  key={idx}
                  className={`relative px-4 py-4 text-xs transition-colors ${
                    idx === 0
                      ? "text-white border-b-2 border-gold"
                      : "text-white/55 hover:text-white border-b-2 border-transparent"
                  }`}
                >
                  {link.label}
                  {link.hasHot && (
                    <span className="absolute top-3 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="ml-auto flex items-center gap-3 py-2">
              <button className="p-2 text-white/60 hover:text-white">
                <Bell className="w-4 h-4" />
              </button>
              <button className="bg-gold text-ocean-deep text-xs font-bold px-4 py-1.5 rounded-md">
                Join Discord
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Navigation Principles */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Persistent Header</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Navigation stays visible on scroll. Logo always links home. Current page is underlined with gold accent.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Hot Indicators</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Red dots signal new content (news, alerts). Creates urgency without being intrusive.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Primary CTA</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Gold button for community join. Secondary actions (notifications) are icon-only to reduce clutter.
          </p>
        </Card>
      </div>

      {/* Mobile Nav Preview */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Mobile Bottom Navigation</h3>
      <div className="max-w-xs mx-auto">
        <Card className="p-0 overflow-hidden" hover={false}>
          <div className="bg-foam h-32 flex items-center justify-center">
            <span className="text-xs text-muted-foreground">Content Area</span>
          </div>
          <div className="bg-white border-t border-border flex">
            {["Home", "Calc", "Fruits", "News", "More"].map((label, idx) => (
              <button
                key={idx}
                className={`flex-1 py-3 text-center ${
                  idx === 0 ? "text-ocean-surface font-bold" : "text-muted-foreground"
                }`}
              >
                <span className="text-[10px]">{label}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 bg-gold-pale border-l-[3px] border-gold rounded-r-lg p-4">
        <p className="text-sm text-text-secondary">
          <strong className="text-ocean-deep">Accessibility:</strong> All navigation elements meet WCAG 2.1 AA contrast requirements. 
          Focus states are visible, and keyboard navigation is fully supported.
        </p>
      </div>
    </SectionWrapper>
  )
}
