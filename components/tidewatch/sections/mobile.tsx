import { SectionWrapper, Card } from "../ui-components"
import { Waves, Home, Scale, Apple, Bell, MoreHorizontal } from "lucide-react"

export function MobileSection() {
  return (
    <SectionWrapper
      number="14"
      title="Mobile UX"
      intro="Most Blox Fruits players access websites from mobile devices during gameplay. The mobile experience must be fast, thumb-friendly, and optimized for quick value checks mid-trade."
    >
      {/* Mobile Mockup */}
      <div className="flex justify-center mb-10">
        <div className="w-64 bg-ocean-deep rounded-[2rem] p-2 border-[3px] border-white/15">
          <div className="bg-foam rounded-[1.5rem] overflow-hidden">
            {/* Mobile Header */}
            <div className="bg-ocean-deep px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Waves className="w-4 h-4 text-gold" />
                <span className="font-serif text-white text-sm font-bold">TideWatch</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Bell className="w-3.5 h-3.5 text-white/70" />
                </button>
              </div>
            </div>

            {/* Mobile Content */}
            <div className="p-3 space-y-3 min-h-[400px]">
              {/* Quick Search */}
              <div className="bg-white rounded-xl p-3 border border-border">
                <input
                  type="text"
                  placeholder="Search fruits..."
                  className="w-full text-sm text-muted-foreground bg-transparent outline-none"
                />
              </div>

              {/* Value Cards */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "Leopard", value: "45M", trend: "+2.3%" },
                  { name: "Dragon", value: "38M", trend: "-1.2%" },
                  { name: "Dough", value: "28M", trend: "+5.1%" },
                  { name: "Spirit", value: "22M", trend: "+0.8%" },
                ].map((fruit, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-3 border border-border">
                    <p className="font-serif text-xs font-semibold text-ocean-deep">{fruit.name}</p>
                    <p className="text-sm font-bold text-gold-dark">{fruit.value}</p>
                    <p className={`text-[10px] font-bold ${fruit.trend.startsWith("+") ? "text-green-500" : "text-red-500"}`}>
                      {fruit.trend}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Calc CTA */}
              <button className="w-full bg-gold text-ocean-deep font-bold text-sm py-3 rounded-xl">
                Quick Trade Check
              </button>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-white border-t border-border flex">
              {[
                { icon: Home, label: "Home", active: true },
                { icon: Scale, label: "Calc", active: false },
                { icon: Apple, label: "Fruits", active: false },
                { icon: Bell, label: "News", active: false },
                { icon: MoreHorizontal, label: "More", active: false },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <button
                    key={idx}
                    className={`flex-1 py-3 flex flex-col items-center gap-1 ${
                      item.active ? "text-ocean-surface" : "text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className={`text-[9px] ${item.active ? "font-bold" : ""}`}>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile UX Principles */}
      <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-4">Mobile Design Principles</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Thumb-Zone Optimization</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Primary actions (calculator, search) are within easy thumb reach. Navigation at bottom, not top.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Large Touch Targets</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Minimum 44x44px touch targets. Fruit cards and buttons are generously sized for tap accuracy.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Instant Load Times</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Users are checking values mid-trade. Page load must be under 2 seconds on 3G connections.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Offline-First Data</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Cache recent values locally. Show stale data with timestamp rather than loading spinner.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">Minimal Data Usage</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Compress images, lazy-load non-critical content. Respect users on limited data plans.
          </p>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-2">PWA Support</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Add to home screen capability. Push notifications for value alerts and scam warnings.
          </p>
        </Card>
      </div>
    </SectionWrapper>
  )
}
