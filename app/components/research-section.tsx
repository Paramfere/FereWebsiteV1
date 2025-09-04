"use client"

import { useState } from "react"
import { ChevronRight, Brain, TrendingUp, Target, Zap, ArrowRight } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"

export default function ResearchSection() {
  const { isDegenMode } = useDegenMode()
  const [activeFeature, setActiveFeature] = useState("sentiment")
  const [demoQuery, setDemoQuery] = useState("")
  const [demoResponse, setDemoResponse] = useState("")

  const features = {
    sentiment: {
      title: "Sentiment Analysis",
      description: "Real-time social media sentiment tracking across crypto communities",
      icon: Brain,
      color: "green",
      demo: "Analyze SOL sentiment across Twitter, Reddit, and Telegram"
    },
    momentum: {
      title: "Momentum Detection",
      description: "Identify trending assets before they break out",
      icon: TrendingUp,
      color: "green",
      demo: "Show me trending tokens with highest momentum scores"
    },
    arbitrage: {
      title: "Arbitrage Opportunities",
      description: "Cross-exchange price differences and execution strategies",
      icon: Target,
      color: "green",
      demo: "Find arbitrage opportunities between major exchanges"
    },
    execution: {
      title: "Smart Execution",
      description: "Optimal order routing and slippage minimization",
      icon: Zap,
      color: "green",
      demo: "Calculate optimal execution strategy for large orders"
    },
  }

  const handleDemoQuery = () => {
    const feature = features[activeFeature as keyof typeof features]
    setDemoResponse(`AI Analysis: ${feature.demo}\n\nConfidence: 94%\nRecommendation: Strong buy signal detected with institutional accumulation. DeFi TVL +340%, validator growth accelerating. Target: $185-190`)
  }

  return (
    <section
      id="research"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-black via-[#0a1a0a] to-black"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDegenMode ? "" : "neural-grid-dense opacity-15"}`} />
        {!isDegenMode && <div className="floating-orb w-64 h-64 bg-green-500/10 bottom-10 left-10" />}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Mobile-first layout: Content first, then demo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Content Section - Always first on mobile */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
                <span>AI </span><span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">Research</span>
              </h2>
              <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-gray-300"}`}>
                Leverage deep AI insights to formulate winning strategies.
              </p>
            </div>

            <div className="space-y-3">
              {Object.entries(features).map(([key, feature]) => {
                const Icon = feature.icon
                const isActive = activeFeature === key
                return (
                  <button
                    key={key}
                    onClick={() => setActiveFeature(key)}
                    className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 text-left hover-lift focus-ring ${
                      isActive
                        ? isDegenMode
                          ? "terminal-bg terminal-border scan-line"
                          : "glass-morphism-strong border-emerald-500/30"
                        : isDegenMode
                          ? "bg-gray-900/20 border border-gray-800 hover:terminal-border"
                          : "glass-morphism hover:bg-white/10"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? isDegenMode
                            ? "bg-green-500/20 border border-green-500/30"
                            : `bg-${feature.color}-500/20 border border-${feature.color}-500/30`
                          : isDegenMode
                            ? "bg-gray-800/50 border border-gray-700/30"
                            : "bg-gray-800/50 border border-gray-700/30"
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          isActive ? (isDegenMode ? "text-green-400" : `text-${feature.color}-400`) : "text-gray-400"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-semibold text-base mb-0.5 ${
                          isActive
                            ? isDegenMode
                              ? "terminal-text"
                              : "text-white"
                            : isDegenMode
                              ? "text-gray-300"
                              : "text-gray-300"
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                        {feature.description}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? "rotate-90" : ""
                      } ${isDegenMode ? "text-green-400" : "text-gray-400"}`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Demo Section - Second on mobile, side-by-side on desktop */}
          <div className={`rounded-2xl p-6 transition-all duration-500 hover-lift ${
            isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
          }`}>
            <div className="flex items-center space-x-2 mb-6">
              <Brain className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
              <span className={`font-semibold text-lg ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                AI Research Demo
              </span>
            </div>

            {/* Demo Interface */}
            <div className={`rounded-xl p-4 mb-6 ${
              isDegenMode ? "bg-black/50 terminal-border" : "bg-gray-800/50 border border-gray-700/30"
            }`}>
              <div className="flex items-center space-x-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${isDegenMode ? "bg-green-400" : "bg-emerald-400"} animate-pulse`} />
                <span className={`text-sm ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                  {features[activeFeature as keyof typeof features].demo}
                </span>
              </div>
            </div>

            {/* Demo Response */}
            {demoResponse && (
              <div className={`rounded-xl p-4 mb-4 ${
                isDegenMode ? "bg-black/50 terminal-border" : "bg-gray-800/50 border border-gray-700/30"
              }`}>
                <div className="flex items-center space-x-2 mb-3">
                  <img src="/tokens/sol.png" alt="SOL" className="w-6 h-6 rounded-full" />
                  <div>
                    <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                      AI Analysis
                    </div>
                    <div className={`text-xs ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>94% Confidence</div>
                  </div>
                </div>
                <p className={`text-sm mb-3 leading-relaxed ${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}>
                  Strong bullish momentum with institutional accumulation. DeFi TVL +340%, validator growth accelerating.
                </p>
                <div className="flex items-center justify-between">
                  <span className={`font-medium text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                    Target: $185-190
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className={`w-10 h-1.5 rounded-full overflow-hidden ${isDegenMode ? "bg-gray-800" : "bg-gray-700"}`}>
                      <div
                        className={`h-full rounded-full ${isDegenMode ? "bg-green-400" : "bg-emerald-400"}`}
                        style={{ width: "85%" }}
                      />
                    </div>
                    <span className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>85%</span>
                  </div>
                </div>
              </div>
            )}

            {/* Demo Action Button */}
            <button
              onClick={handleDemoQuery}
              className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                isDegenMode
                  ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                  : "bg-emerald-500 hover:bg-emerald-600 text-white"
              }`}
            >
              <span>Run AI Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}