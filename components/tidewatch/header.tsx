"use client"

import { Waves, Menu, X } from "lucide-react"
import { useState } from "react"

export type ViewId = "home" | "values" | "calculator" | "fruits" | "news" | "about"

interface HeaderProps {
  activeView: ViewId
  onViewChange: (view: ViewId) => void
}

const navItems: { id: ViewId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "values", label: "Values" },
  { id: "calculator", label: "Calculator" },
  { id: "fruits", label: "Fruits" },
  { id: "news", label: "News" },
  { id: "about", label: "About" },
]

export function Header({ activeView, onViewChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ocean-deep/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onViewChange("home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center group-hover:bg-gold/30 transition-colors">
              <Waves className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-white tracking-tight">
                TideWatch
              </h1>
              <p className="text-[8px] uppercase tracking-[0.2em] text-gold -mt-0.5">
                Blox Fruits Trading
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeView === item.id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => onViewChange("calculator")}
              className="bg-gold hover:bg-gold-light text-ocean-deep font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
            >
              Open Calculator
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/60 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ocean-deep border-t border-white/10">
          <nav className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id)
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeView === item.id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3">
              <button
                onClick={() => {
                  onViewChange("calculator")
                  setMobileMenuOpen(false)
                }}
                className="w-full bg-gold hover:bg-gold-light text-ocean-deep font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Open Calculator
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
