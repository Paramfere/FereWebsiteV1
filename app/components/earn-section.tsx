"use client"

import { useState } from "react"
import { Bot, Share2, Users, TrendingUp, ChevronRight } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"
import TypewriterEffect from "./typewriter-effect"

const EarnSection = () => {
  const [activeFeature, setActiveFeature] = useState("agents")
  const { isDegenMode } = useDegenMode()

  const features = {
    agents: {
      title: "Create and Copy Agents",
      description: "Deploy AI bots with 125% average ROI",
      icon: Bot,
      color: "emerald",
      prompts: [
        "Deploy Alpha Hunter bot for automated trading",
        "Show me the top-performing earning agents",
        "Create a new AI trading agent with custom parameters",
      ],
      demo: (
        <div className="space-y-3">
          <div className={`rounded-xl p-4 ${isDegenMode ? "terminal-bg terminal-border" : "glass-morphism"}`}>
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center space-x-2.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isDegenMode ? "bg-green-500/20" : "bg-emerald-500/20"
                  }`}
                >
                  <Bot className={`w-4 h-4 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
                </div>
                <div>
                  <div className={`font-medium text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    Alpha Hunter Pro
                  </div>
                  <div className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    2.3K followers
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-bold text-base ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                  +125%
                </div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>30d ROI</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className={`rounded-lg p-2.5 ${isDegenMode ? "bg-black/50" : "bg-gray-800/50"}`}>
                <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>$2,847</div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                  Copy Fees
                </div>
              </div>
              <div className={`rounded-lg p-2.5 ${isDegenMode ? "bg-black/50" : "bg-gray-800/50"}`}>
                <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>89%</div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>Win Rate</div>
              </div>
              <div className={`rounded-lg p-2.5 ${isDegenMode ? "bg-black/50" : "bg-gray-800/50"}`}>
                <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>247</div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>Trades</div>
              </div>
            </div>
          </div>
          <button
            className={`w-full ${
              isDegenMode
                ? "terminal-border terminal-text bg-black/50 hover:bg-green-500/10"
                : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black"
            } py-3 rounded-xl font-medium text-sm transition-all duration-300`}
          >
            Deploy New Agent
          </button>
        </div>
      ),
    },
    share: {
      title: "Share to Earn",
      description: "Earn copy fees and monetise your alpha",
      icon: Share2,
      color: "purple",
      prompts: [
        "Show me how to earn copy fees from my strategies",
        "Monetize my trading alpha with Fere's platform",
        "Share my agent's performance to attract followers",
      ],
      demo: (
        <div className="space-y-3">
          <div
            className={`rounded-xl p-4 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-purple-500/10 border border-purple-500/20"
            }`}
          >
            <div className="flex items-center space-x-2.5 mb-2.5">
              <Share2 className={`w-6 h-6 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
              <div>
                <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
                  Share Your Strategy
                </h4>
                <p className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-purple-200"}`}>
                  Earn 15% of profits from followers
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <div
                className={`flex items-center justify-between p-2 ${isDegenMode ? "bg-black/50" : "bg-black/20"} rounded-lg`}
              >
                <span className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-300"}`}>
                  Total Followers
                </span>
                <span className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>3,139</span>
              </div>
              <div
                className={`flex items-center justify-between p-2 ${isDegenMode ? "bg-black/50" : "bg-black/20"} rounded-lg`}
              >
                <span className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-300"}`}>
                  Monthly Copy Fees
                </span>
                <span className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                  $4,081
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    army: {
      title: "Create Your Army",
      description: "Build a following of 1000+ traders",
      icon: Users,
      color: "blue",
      prompts: [
        "How can I grow my follower army on Fere?",
        "Build a community of successful copy traders",
        "Attract more copy traders to my automated strategies",
      ],
      demo: (
        <div className="space-y-3">
          <div
            className={`rounded-xl p-4 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-blue-500/10 border border-blue-500/20"
            }`}
          >
            <div className="text-center mb-3">
              <div className={`text-2xl font-bold ${isDegenMode ? "text-green-400" : "text-blue-400"}`}>3,247</div>
              <div className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                Total Army Size
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className={`rounded-lg p-2.5 text-center ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
                <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>156</div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                  New This Week
                </div>
              </div>
              <div className={`rounded-lg p-2.5 text-center ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
                <div className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                  94%
                </div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                  Retention Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    passive: {
      title: "Create an Army That Earns",
      description: "Passive income from automated trading",
      icon: TrendingUp,
      color: "amber",
      prompts: [
        "Show me my passive income potential from automated trading",
        "How can I earn passively with Fere's copy trading features?",
        "Maximize my automated earnings through agent deployment",
      ],
      demo: (
        <div className="space-y-3">
          <div
            className={`rounded-xl p-4 ${
              isDegenMode ? "terminal-bg terminal-border" : "bg-amber-500/10 border border-amber-500/20"
            }`}
          >
            <div className="text-center mb-3">
              <div className={`text-2xl font-bold ${isDegenMode ? "text-green-400" : "text-amber-400"}`}>$12,847</div>
              <div className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                Monthly Passive Income
              </div>
            </div>
            <div className="space-y-2">
              <div
                className={`flex items-center justify-between p-2 ${isDegenMode ? "bg-black/50" : "bg-black/20"} rounded-lg`}
              >
                <span className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-300"}`}>
                  Trading Profits
                </span>
                <span className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                  $8,234
                </span>
              </div>
              <div
                className={`flex items-center justify-between p-2 ${isDegenMode ? "bg-black/50" : "bg-black/20"} rounded-lg`}
              >
                <span className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-300"}`}>
                  Copy Fees
                </span>
                <span className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-purple-400"}`}>
                  $4,613
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  }

  return (
    <section
      id="earn"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-black via-[#0a1a0a] to-black"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDegenMode ? "" : "neural-grid-dense opacity-15"}`} />
        {!isDegenMode && <div className="floating-orb w-64 h-64 bg-green-500/10 bottom-10 left-10" />}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Dynamic Agent Dashboard */}
          <div
            className={`rounded-2xl p-6 transition-all duration-500 hover-lift ${
              isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
            }`}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Bot className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
              <span className={`font-semibold text-lg ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                Earning Dashboard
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
                <span className={`text-gray-400 ${isDegenMode ? "terminal-text opacity-80" : ""}`}>Last updated</span>
                <span className={`text-emerald-400 ${isDegenMode ? "terminal-text" : ""}`}>2 minutes ago</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2
              className={`text-4xl md:text-5xl font-bold leading-tight ${
                isDegenMode ? "terminal-text font-mono text-glow" : "text-white"
              }`}
            >
              Earn{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Passively
              </span>
            </h2>

            <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-gray-300"}`}>
              Deploy autonomous agents and build a following to generate passive income.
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
        </div>
      </div>
    </section>
  )
}

export default EarnSection
