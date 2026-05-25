"use client"

import { useState } from "react"
import { TrendingUp, TrendingDown, Search, Filter, Waves, ArrowUpDown, Minus, ShieldCheck, Gem, ShoppingCart, Sparkles } from "lucide-react"
import type { ViewId } from "../header"
import { masterFruitsData } from "@/lib/fruits-data"

function formatValue(value: number): string {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(2)}B`
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`
  }
  return value.toLocaleString()
}

const rarityColors: Record<string, string> = {
  Mythical: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
  Legendary: "bg-gradient-to-r from-gold to-gold-light text-ocean-deep",
  Rare: "bg-ocean-surface text-white",
  Uncommon: "bg-ocean-light text-white",
  Common: "bg-gray-400 text-white",
  Limited: "bg-gradient-to-r from-red-500 to-amber-500 text-white",
  Gamepass: "bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
}

const demandColors: Record<string, string> = {
  "10/10": "text-red-600 bg-red-50",
  "9/10": "text-orange-600 bg-orange-50",
  "8/10": "text-orange-500 bg-orange-50/50",
  "7/10": "text-yellow-600 bg-yellow-50",
  "6/10": "text-yellow-500 bg-yellow-50/50",
  "5/10": "text-blue-600 bg-blue-50",
  "4/10": "text-blue-500 bg-blue-50/50",
  "3/10": "text-gray-600 bg-gray-50",
  "2/10": "text-gray-500 bg-gray-50/50",
  "1/10": "text-gray-400 bg-gray-50/30",
}

interface ValuesViewProps {
  onNavigate: (view: ViewId) => void
}

export function ValuesView({ onNavigate }: ValuesViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRarity, setSelectedRarity] = useState<string>("All")
  const [sortBy, setSortBy] = useState<"value" | "name" | "change">("value")
  // RESTORED: Limited is back in the active tab categories
  const [activeCategory, setActiveCategory] = useState<"Physical" | "Permanent" | "Gamepass" | "Limited">("Physical")

  // Robust category capturing logic for the database records
  const currentCategoryItems = masterFruitsData.filter((f) => {
    if (activeCategory === "Limited") {
      return f.category?.toLowerCase().includes("limit") || f.rarity?.toLowerCase().includes("limit")
    }
    return f.category?.toLowerCase() === activeCategory.toLowerCase()
  })

  // Filter grid items by search queries or active rarity parameters
  const filteredFruits = currentCategoryItems
    .filter((f) => {
      const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesRarity = selectedRarity === "All" || f.rarity === selectedRarity
      return matchesSearch && matchesRarity
    })
    .sort((a, b) => {
      if (sortBy === "value") return b.value - a.value
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "change") {
        const trendOrder: Record<string, number> = { "Overpaid": 3, "Stable": 2, "Unstable": 1, "Underpaid": 0 }
        return (trendOrder[b.trend || ""] || 0) - (trendOrder[a.trend || ""] || 0)
      }
      return 0
    })

  // REMOVED: "Limited" is gone from this bottom row selection array
  const rarities = ["All", "Mythical", "Legendary", "Rare", "Uncommon"]

  return (
    <div className="min-h-screen bg-foam pt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-ocean-deep text-gold px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase mb-4">
            <TrendingUp className="w-4 h-4" /> Live Values
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ocean-deep mb-3">
            Fruit Values
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Real-time values updated 24/7 by our expert moderator team
          </p>
        </div>

        {/* Category Navigation Tabs - RESTORED: Limiteds Tab is here */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-ocean-deep/5 p-1.5 rounded-2xl border border-border/60 backdrop-blur-sm flex-wrap justify-center gap-1">
            <button
              onClick={() => { setActiveCategory("Physical"); setSelectedRarity("All"); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
                activeCategory === "Physical"
                  ? "bg-white text-ocean-deep shadow-md shadow-ocean-deep/5"
                  : "text-muted-foreground hover:text-ocean-deep"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Physical Fruits
            </button>
            <button
              onClick={() => { setActiveCategory("Permanent"); setSelectedRarity("All"); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
                activeCategory === "Permanent"
                  ? "bg-gradient-to-r from-amber-500 to-gold text-ocean-deep shadow-md shadow-gold/25"
                  : "text-muted-foreground hover:text-ocean-deep"
              }`}
            >
              <Gem className="w-4 h-4" />
              Permanent Fruits
            </button>
            <button
              onClick={() => { setActiveCategory("Gamepass"); setSelectedRarity("All"); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
                activeCategory === "Gamepass"
                  ? "bg-white text-ocean-deep shadow-md shadow-ocean-deep/5"
                  : "text-muted-foreground hover:text-ocean-deep"
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              Gamepasses
            </button>
            <button
              onClick={() => { setActiveCategory("Limited"); setSelectedRarity("All"); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
                activeCategory === "Limited"
                  ? "bg-white text-ocean-deep shadow-md shadow-ocean-deep/5"
                  : "text-muted-foreground hover:text-ocean-deep"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Limiteds
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="bg-white rounded-2xl p-4 md:p-6 border border-border mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={`Search ${activeCategory.toLowerCase()}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
              />
            </div>

            {/* Rarity Filter - Hidden on Gamepasses/Limiteds where it isn't relevant */}
            {activeCategory !== "Gamepass" && activeCategory !== "Limited" && (
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <div className="flex gap-1 flex-wrap">
                  {rarities.map((rarity) => (
                    <button
                      key={rarity}
                      onClick={() => setSelectedRarity(rarity)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedRarity === rarity
                          ? "bg-ocean-deep text-white"
                          : "bg-ocean-mist text-ocean-surface hover:bg-ocean-pale"
                      }`}
                    >
                      {rarity}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold bg-white"
              >
                <option value="value">Sort by Value</option>
                <option value="name">Sort by Name</option>
                <option value="change">Sort by Trend</option>
              </select>
            </div>
          </div>
        </div>

        {/* Fruits Display Grid */}
        {filteredFruits.length === 0 ? (
          <div className="flex items-center justify-center min-h-[400px] text-muted-foreground bg-white rounded-xl border border-border">
            No items found matching your criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredFruits.map((fruit) => (
              <button
                key={fruit.name}
                onClick={() => onNavigate("calculator")}
                className="bg-white rounded-xl p-5 border border-border hover:shadow-lg hover:border-gold/30 transition-all duration-200 text-left group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-ocean-mist flex items-center justify-center group-hover:bg-ocean-pale transition-colors">
                    <Waves className="w-6 h-6 text-ocean-surface" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded ${rarityColors[fruit.rarity] || "bg-gray-500 text-white"}`}>
                    {fruit.rarity}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-semibold text-ocean-deep mb-1">{fruit.name}</h3>
                <p className="text-2xl font-bold text-gold-dark mb-3">{formatValue(fruit.value)}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {fruit.trend === "Overpaid" ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : fruit.trend === "Underpaid" ? (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    ) : (
                      <Minus className="w-4 h-4 text-amber-500" />
                    )}
                    <span className={`text-sm font-bold ${
                      fruit.trend === "Overpaid" ? "text-green-500" : 
                      fruit.trend === "Stable" ? "text-amber-500" : 
                      fruit.trend === "Underpaid" ? "text-red-500" : 
                      "text-gray-400"
                    }`}>
                      {fruit.trend}
                    </span>
                  </div>
                  {fruit.demand && (
                    <span className={`text-[10px] font-bold px-2 py-1 rounded ${demandColors[fruit.demand] || "text-gray-600 bg-gray-50"}`}>
                      {fruit.demand} Demand
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Dynamic Stats Footer Bar */}
        <div className="mt-12 bg-gradient-to-r from-ocean-deep to-ocean-surface rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-serif text-3xl font-bold text-gold-light">
                {currentCategoryItems.length}
              </p>
              <p className="text-xs text-white/60 uppercase tracking-wider mt-1">Total Active {activeCategory}s</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-gold-light">
                {currentCategoryItems.filter(f => f.trend === "Overpaid").length}
              </p>
              <p className="text-xs text-white/60 uppercase tracking-wider mt-1">High Trend</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-gold-light">
                {currentCategoryItems.filter(f => f.trend === "Underpaid").length}
              </p>
              <p className="text-xs text-white/60 uppercase tracking-wider mt-1">Low Trend</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-gold-light">
                {formatValue(
                  currentCategoryItems.length > 0
                    ? currentCategoryItems.reduce((sum, f) => sum + (f.value || 0), 0) / currentCategoryItems.length
                    : 0
                )}
              </p>
              <p className="text-xs text-white/60 uppercase tracking-wider mt-1">Avg Category Value</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FruitsView({ onNavigate }: { onNavigate: (view: ViewId) => void }) {
  return <ValuesView onNavigate={onNavigate} />
}