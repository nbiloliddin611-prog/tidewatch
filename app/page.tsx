"use client"

import { useState } from "react"
import { Header, type ViewId } from "@/components/tidewatch/header"
import { HomeView } from "@/components/tidewatch/views/home-view"
import { CalculatorView } from "@/components/tidewatch/views/calculator-view"
import { ValuesView, FruitsView } from "@/components/tidewatch/views/values-view"
import { NewsView } from "@/components/tidewatch/views/news-view"
import { AboutView } from "@/components/tidewatch/views/about-view"

export default function TideWatch() {
  const [activeView, setActiveView] = useState<ViewId>("home")

  const renderView = () => {
    switch (activeView) {
      case "home":
        return <HomeView onNavigate={setActiveView} />
      case "values":
        return <ValuesView onNavigate={setActiveView} />
      case "calculator":
        return <CalculatorView />
      case "fruits":
        return <FruitsView onNavigate={setActiveView} />
      case "news":
        return <NewsView />
      case "about":
        return <AboutView />
      default:
        return <HomeView onNavigate={setActiveView} />
    }
  }

  return (
    <div className="min-h-screen bg-foam">
      <Header activeView={activeView} onViewChange={setActiveView} />
      <main>{renderView()}</main>
    </div>
  )
}
