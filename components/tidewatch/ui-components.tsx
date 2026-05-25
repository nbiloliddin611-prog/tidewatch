import { ReactNode } from "react"

interface SectionWrapperProps {
  number: string
  title: string
  intro: string
  children: ReactNode
  dark?: boolean
}

export function SectionWrapper({ number, title, intro, children, dark = false }: SectionWrapperProps) {
  return (
    <div className={`min-h-screen ${dark ? "bg-ocean-deep" : "bg-foam"}`}>
      <div className="max-w-5xl mx-auto px-8 py-16">
        <header className="mb-12">
          <p
            className={`text-[10px] font-bold tracking-[0.25em] uppercase mb-2 ${
              dark ? "text-gold-light" : "text-gold-dark"
            }`}
          >
            Section {number}
          </p>
          <h2
            className={`font-serif text-3xl md:text-4xl font-semibold mb-4 leading-tight ${
              dark ? "text-white" : "text-ocean-deep"
            }`}
          >
            {title}
          </h2>
          <div className="w-10 h-[3px] bg-gold rounded-full mb-6" />
          <p
            className={`text-lg leading-relaxed max-w-3xl ${
              dark ? "text-white/65" : "text-text-secondary"
            }`}
          >
            {intro}
          </p>
        </header>
        <div>{children}</div>
      </div>
    </div>
  )
}

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl p-6 shadow-[var(--card-shadow)] border border-border ${
        hover ? "card-hover" : ""
      } ${className}`}
    >
      {children}
    </div>
  )
}

interface MvpBadgeProps {
  className?: string
}

export function MvpBadge({ className = "" }: MvpBadgeProps) {
  return (
    <span
      className={`inline-block text-[9px] font-bold tracking-[0.1em] uppercase bg-gold text-ocean-deep px-2 py-0.5 rounded ${className}`}
    >
      MVP
    </span>
  )
}

interface TagProps {
  variant: "trust" | "data" | "ux" | "mvp"
  children: ReactNode
}

export function Tag({ variant, children }: TagProps) {
  const variants = {
    trust: "bg-ocean-pale text-ocean-surface",
    data: "bg-gold-pale text-gold-dark",
    ux: "bg-green-50 text-green-700",
    mvp: "bg-gold text-ocean-deep",
  }

  return (
    <span
      className={`inline-block text-[10px] font-bold tracking-[0.1em] uppercase px-2 py-1 rounded ${variants[variant]}`}
    >
      {children}
    </span>
  )
}

interface PriorityPillProps {
  level: "high" | "medium" | "low"
}

export function PriorityPill({ level }: PriorityPillProps) {
  const variants = {
    high: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-red-100 text-red-700",
  }

  const labels = {
    high: "High",
    medium: "Medium",
    low: "Low",
  }

  return (
    <span
      className={`inline-block text-[9px] font-bold tracking-[0.1em] uppercase px-2 py-0.5 rounded-full ${variants[level]}`}
    >
      {labels[level]}
    </span>
  )
}
