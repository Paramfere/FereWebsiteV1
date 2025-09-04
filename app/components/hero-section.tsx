"use client"

import { ArrowRight, Play, Zap, Brain, Shield } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"

export default function HeroSection() {
  const { isDegenMode } = useDegenMode()

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDegenMode ? "" : "neural-grid-dense opacity-30"}`} />
        {!isDegenMode && <div className="floating-orb w-64 h-64 bg-green-500/10 bottom-10 left-10" />}
        
        {/* Static SVG Grid Background */}
        <svg
          className="absolute inset-0 w-full h-full opacity-40"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ff90" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#00ff90" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          {/* Denser grid lines */}
          <g stroke="url(#gridGradient)" strokeWidth="0.08" fill="none">
            {/* Vertical lines */}
            {[...Array(21)].map((_, i) => (
              <line key={`v-${i}`} x1={i * 5} y1="0" x2={i * 5} y2="100" />
            ))}
            {/* Horizontal lines */}
            {[...Array(21)].map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 5} x2="100" y2={i * 5} />
            ))}
          </g>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="space-y-8">
          {/* Main Heading */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-white">AI precision</span>
              <br />
              <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">
                trading
              </span>
            </h1>
            <p className={`text-xl md:text-2xl max-w-3xl mx-auto ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-gray-300"}`}>
              Discover hidden opportunities with AI-powered insights and execute trades with confidence
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => window.open("/waitlist", "_blank")}
              className={`group px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-300 focus-ring hover-lift ${
                isDegenMode
                  ? "terminal-border terminal-text bg-black hover:bg-green-500/10 hover:shadow-[0_0_30px_rgba(0,255,65,0.5)]"
                  : "bg-gradient-to-r from-green-500 to-green-700 text-black hover:from-green-400 hover:to-green-600 shadow-xl hover:shadow-green-500/20"
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>Start Trading</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button
              className={`group px-7 py-3.5 rounded-xl font-medium text-base transition-all duration-300 focus-ring hover-lift ${
                isDegenMode ? "terminal-text hover:bg-green-500/5" : "text-white hover:bg-white/5 glass-morphism"
              }`}
            >
              <span className="flex items-center space-x-2">
                <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Watch Demo</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
