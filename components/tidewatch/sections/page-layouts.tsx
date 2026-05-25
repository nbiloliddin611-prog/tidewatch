import { SectionWrapper, Card, MvpBadge } from "../ui-components"
import { Scale, Plus, ArrowLeftRight } from "lucide-react"

export function PageLayoutsSection() {
  return (
    <SectionWrapper
      number="03"
      title="Page UX Layouts"
      intro="Each major page type has a distinct layout architecture optimized for its primary use case. The Trade Calculator and Fruit Database are the two most critical experiences."
    >
      {/* Trade Calculator Mockup */}
      <Card className="p-0 overflow-hidden mb-8" hover={false}>
        <div className="bg-ocean-deep text-white px-5 py-4 flex items-center gap-3">
          <Scale className="w-5 h-5 text-gold" />
          <span className="font-serif text-lg">Trade Calculator</span>
          <MvpBadge className="ml-2" />
        </div>

        <div className="p-6">
          {/* Calculator Layout */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-6 mb-6">
            {/* Your Side */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
                Your Offer
              </p>
              <div className="space-y-3">
                <div className="bg-ocean-mist border-2 border-dashed border-ocean-light/30 rounded-xl p-4 text-center">
                  <p className="font-serif text-sm font-semibold text-ocean-deep">Leopard</p>
                  <p className="text-xs font-bold text-gold-dark">45,000,000</p>
                </div>
                <div className="bg-ocean-mist border-2 border-dashed border-ocean-light/30 rounded-xl p-4 text-center">
                  <p className="font-serif text-sm font-semibold text-ocean-deep">Buddha</p>
                  <p className="text-xs font-bold text-gold-dark">18,000,000</p>
                </div>
                <button className="w-full py-2 border-2 border-dashed border-ocean-light/30 rounded-xl text-ocean-light text-xs flex items-center justify-center gap-2 hover:bg-ocean-mist transition-colors">
                  <Plus className="w-4 h-4" /> Add Fruit
                </button>
              </div>
              <div className="mt-4 text-center">
                <p className="text-[10px] text-muted-foreground">Total Value</p>
                <p className="font-serif text-lg font-bold text-ocean-deep">63,000,000</p>
              </div>
            </div>

            {/* VS Divider */}
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-ocean-mist flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5 text-slate-light" />
              </div>
            </div>

            {/* Their Side */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
                Their Offer
              </p>
              <div className="space-y-3">
                <div className="bg-ocean-mist border-2 border-dashed border-ocean-light/30 rounded-xl p-4 text-center">
                  <p className="font-serif text-sm font-semibold text-ocean-deep">Dragon</p>
                  <p className="text-xs font-bold text-gold-dark">38,000,000</p>
                </div>
                <div className="bg-ocean-mist border-2 border-dashed border-ocean-light/30 rounded-xl p-4 text-center">
                  <p className="font-serif text-sm font-semibold text-ocean-deep">Dough</p>
                  <p className="text-xs font-bold text-gold-dark">28,000,000</p>
                </div>
                <button className="w-full py-2 border-2 border-dashed border-ocean-light/30 rounded-xl text-ocean-light text-xs flex items-center justify-center gap-2 hover:bg-ocean-mist transition-colors">
                  <Plus className="w-4 h-4" /> Add Fruit
                </button>
              </div>
              <div className="mt-4 text-center">
                <p className="text-[10px] text-muted-foreground">Total Value</p>
                <p className="font-serif text-lg font-bold text-ocean-deep">66,000,000</p>
              </div>
            </div>
          </div>

          {/* Fairness Scale */}
          <div className="bg-ocean-mist rounded-xl p-5 text-center">
            <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-muted-foreground mb-3">
              Trade Fairness
            </p>
            <div className="relative h-2 rounded-full fairness-scale-gradient mb-2">
              <div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-ocean-deep rounded-full shadow-md"
                style={{ left: "52%" }}
              />
            </div>
            <div className="flex justify-between text-[9px] text-muted-foreground mb-3">
              <span>You Lose</span>
              <span>Fair</span>
              <span>You Win</span>
            </div>
            <p className="font-serif text-xl font-bold text-green-600">Slightly Fair</p>
            <p className="text-xs text-muted-foreground mt-1">
              You&apos;re receiving ~3M more in value
            </p>
          </div>
        </div>
      </Card>

      {/* Layout Principles */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-3">Calculator UX Principles</h4>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Symmetric two-column layout mirrors real trade screens
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Real-time calculation updates as fruits are added
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Color-coded fairness scale provides instant feedback
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Awakened toggle modifies values with visual indicator
            </li>
          </ul>
        </Card>
        <Card>
          <h4 className="font-serif text-sm font-semibold text-ocean-deep mb-3">Fruit Database UX Principles</h4>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Filterable grid with instant search
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Rarity-based color coding for quick scanning
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Detail pages show value history + demand trends
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
              Quick-add to calculator from any fruit card
            </li>
          </ul>
        </Card>
      </div>
    </SectionWrapper>
  )
}
