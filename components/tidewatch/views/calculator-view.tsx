"use client"

import { useState } from "react"
import { Scale, Plus, ArrowLeftRight, X, Search, Check, ShieldCheck, Gem, ShoppingCart, Sparkles } from "lucide-react"
import { masterFruitsData, type FruitItem } from "@/lib/fruits-data"

function formatValue(value: number): string {
  if (value >= 1000000000) return `${(value / 1000000000).toFixed(2)}B`
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  return value.toLocaleString()
}

interface SelectedFruit {
  name: string
  value: number
}

export function CalculatorView() {
  const [yourFruits, setYourFruits] = useState<SelectedFruit[]>([])
  const [theirFruits, setTheirFruits] = useState<SelectedFruit[]>([])
  const [showPicker, setShowPicker] = useState<"your" | "their" | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [modalCategory, setModalCategory] = useState<"Physical" | "Permanent" | "Gamepass" | "Limited">("Physical")

  const yourTotal = yourFruits.reduce((sum, f) => sum + f.value, 0)
  const theirTotal = theirFruits.reduce((sum, f) => sum + f.value, 0)
  const difference = theirTotal - yourTotal
  
  const fairnessPercent = yourTotal === 0 && theirTotal === 0 
    ? 50 
    : Math.min(100, Math.max(0, 50 + (difference / Math.max(yourTotal, theirTotal, 1)) * 50))

  const getFairnessVerdict = () => {
    if (yourTotal === 0 && theirTotal === 0) {
      return { text: "Empty Trade", color: "text-gray-400", bg: "bg-gray-500/5" }
    }
    const ratio = Math.abs(difference) / Math.max(yourTotal, theirTotal, 1)
    if (ratio < 0.05) return { text: "Perfect Trade", color: "text-green-500", bg: "bg-green-500/10" }
    if (difference > 0) {
      if (ratio < 0.15) return { text: "Slightly Fair", color: "text-green-600", bg: "bg-green-500/10" }
      if (ratio < 0.30) return { text: "Good Deal", color: "text-green-700", bg: "bg-green-500/10" }
      return { text: "Great Deal!", color: "text-green-700", bg: "bg-green-500/10" }
    } else {
      if (ratio < 0.15) return { text: "Slightly Unfair", color: "text-yellow-600", bg: "bg-yellow-500/10" }
      if (ratio < 0.30) return { text: "Unfair Trade", color: "text-orange-600", bg: "bg-orange-500/10" }
      return { text: "Bad Deal", color: "text-red-600", bg: "bg-red-500/10" }
    }
  }

  const verdict = getFairnessVerdict()

  const addFruit = (fruit: { name: string; value: number }, side: "your" | "their") => {
    if (side === "your") {
      setYourFruits([...yourFruits, fruit])
    } else {
      setTheirFruits([...theirFruits, fruit])
    }
    setShowPicker(null)
    setSearchQuery("")
  }

  const removeFruit = (index: number, side: "your" | "their") => {
    if (side === "your") {
      setYourFruits(yourFruits.filter((_, i) => i !== index))
    } else {
      setTheirFruits(theirFruits.filter((_, i) => i !== index))
    }
  }

  const filteredFruits = masterFruitsData.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = f.category === modalCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-foam pt-16">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-ocean-deep text-gold px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase mb-4">
            <Scale className="w-4 h-4" /> Trade Calculator
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ocean-deep mb-3">
            Calculate Your Trade
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Add items to both sides and instantly see if the trade is fair
          </p>
        </div>

        {/* Calculator Workstation Grid */}
        <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
          <div className="grid md:grid-cols-[1fr_auto_1fr]">
            {/* Your Side */}
            <div className="p-6 md:p-8">
              <p className="text-xs font-bold tracking-[0.15em] uppercase text-ocean-surface mb-4">
                Your Offer
              </p>
              <div className="space-y-3 mb-4">
                {yourFruits.map((fruit, idx) => (
                  <div
                    key={idx}
                    className="bg-ocean-mist rounded-xl p-4 flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-serif font-semibold text-ocean-deep">{fruit.name}</p>
                      <p className="text-sm font-bold text-gold-dark">{formatValue(fruit.value)}</p>
                    </div>
                    <button
                      onClick={() => removeFruit(idx, "your")}
                      className="w-8 h-8 rounded-lg bg-white/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                    >
                      <X className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => { setModalCategory("Physical"); setShowPicker("your"); }}
                  className="w-full py-3 border-2 border-dashed border-ocean-light/30 rounded-xl text-ocean-light text-sm flex items-center justify-center gap-2 hover:bg-ocean-mist hover:border-ocean-light/50 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Item
                </button>
              </div>
              <div className="text-center pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Total Value</p>
                <p className="font-serif text-2xl font-bold text-ocean-deep">
                  {formatValue(yourTotal)}
                </p>
              </div>
            </div>

            {/* VS Divider */}
            <div className="hidden md:flex items-center justify-center px-4 border-x border-border">
              <div className="w-14 h-14 rounded-full bg-ocean-mist flex items-center justify-center">
                <ArrowLeftRight className="w-6 h-6 text-slate-light" />
              </div>
            </div>
            <div className="md:hidden border-t border-border py-3 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-ocean-mist flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5 text-slate-light rotate-90" />
              </div>
            </div>

            {/* Their Side */}
            <div className="p-6 md:p-8">
              <p className="text-xs font-bold tracking-[0.15em] uppercase text-ocean-surface mb-4">
                Their Offer
              </p>
              <div className="space-y-3 mb-4">
                {theirFruits.map((fruit, idx) => (
                  <div
                    key={idx}
                    className="bg-ocean-mist rounded-xl p-4 flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-serif font-semibold text-ocean-deep">{fruit.name}</p>
                      <p className="text-sm font-bold text-gold-dark">{formatValue(fruit.value)}</p>
                    </div>
                    <button
                      onClick={() => removeFruit(idx, "their")}
                      className="w-8 h-8 rounded-lg bg-white/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                    >
                      <X className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => { setModalCategory("Physical"); setShowPicker("their"); }}
                  className="w-full py-3 border-2 border-dashed border-ocean-light/30 rounded-xl text-ocean-light text-sm flex items-center justify-center gap-2 hover:bg-ocean-mist hover:border-ocean-light/50 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Item
                </button>
              </div>
              <div className="text-center pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Total Value</p>
                <p className="font-serif text-2xl font-bold text-ocean-deep">
                  {formatValue(theirTotal)}
                </p>
              </div>
            </div>
          </div>

          {/* Fairness Scale Section */}
          <div className="bg-ocean-mist p-6 md:p-8 border-t border-border">
            <p className="text-xs font-bold tracking-[0.15em] uppercase text-muted-foreground text-center mb-4">
              Trade Fairness
            </p>
            <div className="max-w-md mx-auto">
              <div className="relative h-3 rounded-full bg-gradient-to-r from-red-400 via-yellow-400 via-green-400 via-yellow-400 to-red-400 mb-2">
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-ocean-deep rounded-full shadow-md transition-all duration-300"
                  style={{ left: `calc(${fairnessPercent}% - 10px)` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground mb-6">
                <span>You Lose</span>
                <span>Fair</span>
                <span>You Win</span>
              </div>
              <div className={`text-center rounded-xl p-4 ${verdict.bg}`}>
                <p className={`font-serif text-2xl font-bold ${verdict.color}`}>
                  {verdict.text}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {yourTotal === 0 && theirTotal === 0
                    ? "Add items to start calculating values"
                    : difference === 0
                    ? "Values are perfectly equal"
                    : difference > 0
                    ? `You're receiving ${formatValue(difference)} more in value`
                    : `You're giving ${formatValue(Math.abs(difference))} more in value`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Informational Footer Row */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-border">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center mb-3">
              <Check className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-serif text-sm font-semibold text-ocean-deep mb-1">Fair Trades</h3>
            <p className="text-xs text-muted-foreground">
              A trade within 5% difference is considered fair by most traders.
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-border">
            <div className="w-10 h-10 rounded-lg bg-ocean-pale flex items-center justify-center mb-3">
              <Scale className="w-5 h-5 text-ocean-surface" />
            </div>
            <h3 className="font-serif text-sm font-semibold text-ocean-deep mb-1">Demand Matters</h3>
            <p className="text-xs text-muted-foreground">
              High-demand fruits may be worth more than their listed value.
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-border">
            <div className="w-10 h-10 rounded-lg bg-gold-pale flex items-center justify-center mb-3">
              <ArrowLeftRight className="w-5 h-5 text-gold-dark" />
            </div>
            <h3 className="font-serif text-sm font-semibold text-ocean-deep mb-1">Multi-Fruit Trades</h3>
            <p className="text-xs text-muted-foreground">
              Add multiple fruits per side for complex trade calculations.
            </p>
          </div>
        </div>
      </div>

      {/* Categorized Item Picker Modal */}
      {showPicker && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[85vh] overflow-hidden flex flex-col">
            {/* Modal Title Banner */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-serif text-lg font-semibold text-ocean-deep">
                Add to {showPicker === "your" ? "Your" : "Their"} Offer
              </h3>
              <button
                onClick={() => { setShowPicker(null); setSearchQuery(""); }}
                className="w-8 h-8 rounded-lg hover:bg-ocean-mist flex items-center justify-center"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Modal Search Input Box */}
            <div className="p-4 border-b border-border bg-foam/40">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={`Search ${modalCategory.toLowerCase()} items...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
                />
              </div>
            </div>

           {/* Modal Category Navigation Tabs - EXPANDED & BALANCED */}
<div className="px-4 py-3 border-b border-border bg-white w-full">
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
    <button
      onClick={() => setModalCategory("Physical")}
      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all ${
        modalCategory === "Physical" 
          ? "bg-ocean-deep text-white shadow-md shadow-ocean-deep/10" 
          : "text-muted-foreground hover:text-ocean-deep hover:bg-ocean-mist"
      }`}
    >
      <ShieldCheck className="w-4 h-4 shrink-0" /> Physical
    </button>
    <button
      onClick={() => setModalCategory("Permanent")}
      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all ${
        modalCategory === "Permanent" 
          ? "bg-amber-500 text-white shadow-md shadow-amber-500/10" 
          : "text-muted-foreground hover:text-ocean-deep hover:bg-ocean-mist"
      }`}
    >
      <Gem className="w-4 h-4 shrink-0" /> Permanent
    </button>
    <button
      onClick={() => setModalCategory("Gamepass")}
      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all ${
        modalCategory === "Gamepass" 
          ? "bg-ocean-deep text-white shadow-md shadow-ocean-deep/10" 
          : "text-muted-foreground hover:text-ocean-deep hover:bg-ocean-mist"
      }`}
    >
      <ShoppingCart className="w-4 h-4 shrink-0" /> Gamepasses
    </button>
    <button
      onClick={() => setModalCategory("Limited")}
      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all ${
        modalCategory === "Limited" 
          ? "bg-ocean-deep text-white shadow-md shadow-ocean-deep/10" 
          : "text-muted-foreground hover:text-ocean-deep hover:bg-ocean-mist"
      }`}
    >
      <Sparkles className="w-4 h-4 shrink-0" /> Limiteds
    </button>
  </div>
</div>

            {/* Modal Scrollable Items List */}
          <div className="overflow-y-auto flex-1 p-4 bg-foam/20 min-h-[380px] md:min-h-[420px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 auto-rows-max">
                {filteredFruits.map((fruit) => (
                  <button
                    key={fruit.name}
                    onClick={() => addFruit(fruit, showPicker)}
                    className="p-3 bg-white border border-border rounded-xl hover:border-gold/40 hover:bg-ocean-mist/40 flex items-center justify-between text-left transition-all group"
                  >
                    <div>
                      <p className="font-serif font-semibold text-ocean-deep text-sm group-hover:text-gold-dark transition-colors">{fruit.name}</p>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mt-0.5">{fruit.rarity}</p>
                    </div>
                    <p className="font-bold text-sm text-gold-dark">{formatValue(fruit.value)}</p>
                  </button>
                ))}
              </div>
              
              {filteredFruits.length === 0 && (
                <div className="text-center py-12 text-sm text-muted-foreground">
                  No {modalCategory.toLowerCase()} items found matching your criteria.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}