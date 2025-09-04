"use client"

import { useState, useEffect } from "react"
import { Inter } from "next/font/google"
import { DegenModeProvider } from "./components/degen-mode-provider"
import MatrixRain from "./components/matrix-rain"
import Header from "./components/header"
import HeroSection from "./components/hero-section"
import DemoSection from "./components/demo-section"
import DiscoverSection from "./components/discover-section"
import ResearchSection from "./components/research-section"
import ExecuteSection from "./components/execute-section"
import EarnSection from "./components/earn-section"
import RewardsSection from "./components/rewards-section"
import CommunitySection from "./components/community-section"
import Footer from "./components/footer"

const inter = Inter({ subsets: ["latin"] })

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <DegenModeProvider>
      <div className={`${inter.className} min-h-screen bg-black text-white relative`}>
        <MatrixRain />
        <Header />
        <main>
          <HeroSection />
          <DemoSection />
          <DiscoverSection />
          <ResearchSection />
          <ExecuteSection />
          <EarnSection />
          <RewardsSection />
          <CommunitySection />
        </main>
        <Footer />
      </div>
    </DegenModeProvider>
  )
}
