"use client"

import { useState } from "react"
import { Zap, Target, Bell, Shield, ChevronRight } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"
import TypewriterEffect from "./typewriter-effect"

export default function ExecuteSection() {
  const [activeFeature, setActiveFeature] = useState("snipe")
  const { isDegenMode } = useDegenMode()

  const features = {
    snipe: {
      title: "Alpha Sniping",
      description: "Sub-second execution with MEV protection",
      icon: Zap,
      color: "emerald",
      prompts: [
        "Snipe PEPE at $0.000015 with maximum speed",
        "Execute a quick buy for SOL with MEV protection",
        "Perform a lightning-fast trade on a new listing",
      ],
      demo: (
        <div className="space-y-3">
          <button
            className={`w-full ${
              isDegenMode
                ? "terminal-border terminal-text bg-black/50 hover:bg-green-500/10"
                : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black"
            } p-3.5 rounded-xl font-medium transition-all duration-300 text-left shadow-md`}
          >
            ⚡ "Snipe PEPE at $0.000015"
          </button>
          <div
            className={`rounded-xl p-3.5 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/10 border border-emerald-500/20"
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-sm font-medium ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                Execution Speed
              </span>
              <span className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>47ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-medium ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                MEV Protection
              </span>
              <span className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                Active
              </span>
            </div>
          </div>
        </div>
      ),
    },
    trigger: {
      title: "Event Triggers",
      description: "Automated trades based on AI signals",
      icon: Target,
      color: "blue",
      prompts: [
        "Buy SOL if sentiment > 90% and volume spikes",
        "Set a trigger for a specific price target",
        "Automate trades based on AI-driven market signals",
      ],
      demo: (
        <div className="space-y-3">
          <button
            className={`w-full ${
              isDegenMode ? "terminal-bg terminal-border terminal-text" : "glass-morphism"
            } p-3.5 rounded-xl transition-all duration-300 text-left`}
          >
            🎯 "Buy SOL if sentiment &gt; 90%"
          </button>
          <div className="space-y-2.5">
            <div
              className={`flex items-center justify-between p-3 rounded-lg ${
                isDegenMode ? "terminal-bg terminal-border" : "bg-blue-500/10 border border-blue-500/20"
              }`}
            >
              <span className={isDegenMode ? "terminal-text text-sm" : "text-white text-sm"}>Current Sentiment</span>
              <span className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-blue-400"}`}>87%</span>
            </div>
            <div
              className={`flex items-center justify-between p-3 rounded-lg ${
                isDegenMode ? "terminal-bg terminal-border" : "glass-morphism"
              }`}
            >
              <span className={isDegenMode ? "terminal-text text-sm" : "text-white text-sm"}>Trigger Status</span>
              <span className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-amber-400"}`}>
                Monitoring
              </span>
            </div>
          </div>
        </div>
      ),
    },
    alerts: {
      title: "Smart Alerts",
      description: "Whale movements & opportunities",
      icon: Bell,
      color: "purple",
      prompts: [
        "Set up smart alerts for significant whale movements",
        "Notify me of new trading opportunities in the DeFi sector",
        "Alert me when a token reaches a specific price target",
      ],
      demo: (
        <div className="space-y-2.5">
          <div
            className={`rounded-lg p-3 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-purple-500/10 border border-purple-500/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={isDegenMode ? "terminal-text text-sm" : "text-white text-sm"}>Whale Alert: SOL</span>
              <span className={`text-sm ${isDegenMode ? "terminal-text" : "text-purple-400"}`}>$2.3M moved</span>
            </div>
          </div>
          <div
            className={`rounded-lg p-3 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/10 border border-emerald-500/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={isDegenMode ? "terminal-text text-sm" : "text-white text-sm"}>Volume Spike: PEPE</span>
              <span className={`text-sm ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>+340%</span>
            </div>
          </div>
          <div
            className={`rounded-lg p-3 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-amber-500/10 border border-amber-500/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={isDegenMode ? "terminal-text text-sm" : "text-white text-sm"}>Price Alert: WIF</span>
              <span className={`text-sm ${isDegenMode ? "terminal-text" : "text-amber-400"}`}>Target hit</span>
            </div>
          </div>
        </div>
      ),
    },
    protection: {
      title: "Risk Management",
      description: "Automated portfolio protection",
      icon: Shield,
      color: "amber",
      prompts: [
        "Set a stop loss at -5% portfolio drawdown",
        "Configure automated risk protection for my assets",
        "Protect my portfolio from sudden market crashes",
      ],
      demo: (
        <div className="space-y-3">
          <button
            className={`w-full ${
              isDegenMode ? "terminal-bg terminal-border terminal-text" : "glass-morphism"
            } p-3.5 rounded-xl transition-all duration-300 text-left`}
          >
            🛡️ "Stop loss at -5% portfolio"
          </button>
          <div className="grid grid-cols-2 gap-3">
            <div
              className={`rounded-lg p-3 text-center ${
                isDegenMode ? "terminal-bg terminal-border" : "bg-amber-500/10 border border-amber-500/20"
              }`}
            >
              <div className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-amber-400"}`}>-2.3%</div>
              <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                Current Drawdown
              </div>
            </div>
            <div
              className={`rounded-lg p-3 text-center ${
                isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/10 border border-emerald-500/20"
              }`}
            >
              <div className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                Protected
              </div>
              <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                Portfolio Status
              </div>
            </div>
          </div>
        </div>
      ),
    },
  }

  return (
    <section id="execute" className="py-24 relative overflow-hidden bg-black">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDegenMode ? "" : "neural-grid-dense opacity-15"}`} />
        {!isDegenMode && <div className="floating-orb w-64 h-64 bg-green-500/10 top-10 right-10" />}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
              Execute <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">Instantly</span>
            </h2>

            <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-gray-300"}`}>
              Leverage sub-second execution and smart triggers for optimal trading.
            </p>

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

          {/* Dynamic Execution Interface */}
          <div
            className={`rounded-2xl p-6 transition-all duration-500 hover-lift ${
              isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
            }`}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Zap className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
              <span className={`font-semibold text-lg ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                Execution Center
              </span>
            </div>

            <div
              className={`rounded-xl p-4 mb-6 ${
                isDegenMode ? "bg-black/50 terminal-border" : "bg-gray-800/50 border border-gray-700/30"
              }`}
            >
              <TypewriterEffect words={features[activeFeature as keyof typeof features].prompts} />
            </div>

            {features[activeFeature as keyof typeof features].demo}

            <div className="mt-6 pt-4 border-t border-gray-700/50">
              <div className="flex items-center justify-between text-sm">
                <span className={`text-gray-400 ${isDegenMode ? "terminal-text opacity-80" : ""}`}>System Status</span>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-2 h-2 rounded-full animate-pulse ${isDegenMode ? "bg-green-400" : "bg-emerald-400"}`}
                  />
                  <span className={`text-emerald-400 ${isDegenMode ? "terminal-text" : ""}`}>Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
