"use client"

import { useState } from "react"
import { TrendingUp, Radar, MessageCircle, Bell, ChevronRight } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"
import TypewriterEffect from "./typewriter-effect"

export default function DiscoverSection() {
  const [activeFeature, setActiveFeature] = useState("trending")
  const { isDegenMode } = useDegenMode()

  const features = {
    trending: {
      title: "Live Trend Analysis",
      description: "1.2M+ social mentions tracked in real-time",
      icon: TrendingUp,
      color: "emerald",
      prompts: [
        "Find me the top trending tokens by social volume",
        "Show me tokens with significant price action",
        "What are the most discussed coins right now?",
      ],
      demo: (
        <div className="space-y-3">
          {[
            { token: "PEPE", change: "+15.8%", mentions: "890K", logo: "/tokens/pepe.png", sentiment: 92 },
            { token: "WIF", change: "+8.5%", mentions: "456K", logo: "/tokens/wif.png", sentiment: 78 },
            { token: "BONK", change: "+12.3%", mentions: "234K", logo: "/tokens/bonk.png", sentiment: 65 },
          ].map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 hover-lift ${
                isDegenMode ? "terminal-bg terminal-border scan-line" : "glass-morphism hover:bg-white/10"
              }`}
            >
              <div className="flex items-center space-x-2">
                <img src={item.logo || "/placeholder.svg"} alt={item.token} className="w-7 h-7 rounded-full" />
                <div>
                  <div className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    {item.token}
                  </div>
                  <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    {item.mentions} mentions
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                  {item.change}
                </div>
                <div className="flex items-center space-x-1">
                  <div
                    className={`w-7 h-1 rounded-full overflow-hidden ${isDegenMode ? "bg-gray-800" : "bg-gray-700"}`}
                  >
                    <div
                      className={`h-full rounded-full ${isDegenMode ? "bg-green-400" : "bg-emerald-400"}`}
                      style={{ width: `${item.sentiment}%` }}
                    />
                  </div>
                  <span className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    {item.sentiment}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    social: {
      title: "Social Scanner",
      description: "Find trends across Twitter, Telegram and Farcaster",
      icon: Radar,
      color: "blue",
      prompts: [
        "Scan Telegram for early alpha signals",
        "What's the sentiment on Twitter for Solana?",
        "Identify trending narratives on Farcaster",
      ],
      demo: (
        <div className="space-y-3">
          {[
            { platform: "Twitter", metric: "#SOL ecosystem +340%", color: "blue" },
            { platform: "Telegram", metric: "PEPE whale accumulation detected", color: "purple" },
            { platform: "Farcaster", metric: "WIF community sentiment bullish", color: "emerald" },
          ].map((item, index) => (
            <div
              key={index}
              className={`rounded-lg p-3 ${
                isDegenMode
                  ? "terminal-bg terminal-border"
                  : `bg-${item.color}-500/10 border border-${item.color}-500/20`
              }`}
            >
              <div className="flex items-center space-x-2 mb-1.5">
                <img
                  src={`/platforms/${item.platform.toLowerCase()}.svg`}
                  alt={item.platform}
                  className="w-3.5 h-3.5"
                />
                <span className={`text-xs font-medium ${isDegenMode ? "terminal-text" : `text-${item.color}-400`}`}>
                  {item.platform} Trending
                </span>
              </div>
              <p className={`text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>{item.metric}</p>
            </div>
          ))}
        </div>
      ),
    },
    askfere: {
      title: "Ask Fere",
      description: "Ask Fere for coins and get AI-powered recommendations",
      icon: MessageCircle,
      color: "purple",
      prompts: [
        "What are the best low-cap gems right now?",
        "Recommend a bullish token for short-term gains",
        "Which tokens have strong fundamentals and growth potential?",
      ],
      demo: (
        <div className="space-y-3">
          <div className={`rounded-lg p-3 ${isDegenMode ? "terminal-bg terminal-border" : "glass-morphism"}`}>
            <div className={`text-xs mb-1.5 ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
              You asked:
            </div>
            <div className={isDegenMode ? "terminal-text text-sm" : "text-white text-sm"}>
              "What are the best low-cap gems right now?"
            </div>
          </div>
          <div
            className={`rounded-lg p-3 ${
              isDegenMode
                ? "terminal-bg terminal-border"
                : "bg-gradient-to-r from-purple-500/10 to-emerald-500/10 border border-purple-500/20"
            }`}
          >
            <div className={`text-xs mb-1.5 ${isDegenMode ? "text-green-400" : "text-purple-400"}`}>
              Fere AI recommends:
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className={isDegenMode ? "terminal-text" : "text-white"}>BONK - Meme revival</span>
                <span className={isDegenMode ? "text-green-400" : "text-emerald-400"}>94% confidence</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className={isDegenMode ? "terminal-text" : "text-white"}>WIF - Social momentum</span>
                <span className={isDegenMode ? "text-green-400" : "text-emerald-400"}>87% confidence</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    alerts: {
      title: "Intelligent Alerts",
      description: "Price movements & volume spikes",
      icon: Bell,
      color: "amber",
      prompts: [
        "Set up intelligent alerts for significant price movements",
        "Notify me of unusual volume spikes for any token",
        "Create an alert for whale activity on major exchanges",
      ],
      demo: (
        <div className="space-y-2">
          {[
            { type: "Price Alert", token: "SOL", condition: "Above $180", status: "Active", color: "emerald" },
            { type: "Volume Spike", token: "PEPE", condition: "+50%", status: "Triggered", color: "purple" },
            { type: "Whale Movement", token: "WIF", condition: ">$1M", status: "Monitoring", color: "blue" },
          ].map((alert, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-2.5 rounded-md transition-all duration-300 hover-lift ${
                isDegenMode ? "terminal-bg terminal-border" : "glass-morphism hover:bg-white/5"
              }`}
            >
              <div>
                <div className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                  {alert.type}
                </div>
                <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                  {alert.token} • {alert.condition}
                </div>
              </div>
              <div
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  isDegenMode ? "terminal-border text-green-400" : `bg-${alert.color}-500/20 text-${alert.color}-400`
                }`}
              >
                {alert.status}
              </div>
            </div>
          ))}
        </div>
      ),
    },
  }

  return (
    <section
      id="discover"
      className="py-24 relative overflow-hidden bg-black"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 ${isDegenMode ? "" : "neural-grid-dense opacity-15"}`} />
        {!isDegenMode && <div className="floating-orb w-64 h-64 bg-green-500/10 top-10 right-10" />}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Feature Selection */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2
                className="text-4xl md:text-5xl font-bold leading-tight text-white"
              >
                Uncover <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">Hidden Gems</span>
              </h2>
              <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-white/80"}`}>
                Advanced AI algorithms scan markets 24/7 for opportunities.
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
                          : "glass-morphism-strong border-green-500/30"
                        : isDegenMode
                          ? "bg-black/50 border border-green-900 hover:terminal-border"
                          : "glass-morphism hover:bg-white/10"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? isDegenMode
                            ? "bg-green-500/20 border border-green-500/30"
                            : "bg-green-500/20 border border-green-500/30"
                          : isDegenMode
                            ? "bg-black/50 border border-green-900"
                            : "bg-black/50 border border-green-900"
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          isActive ? (isDegenMode ? "text-green-400" : "text-green-400") : "text-white/60"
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
                              ? "text-white/80"
                              : "text-white/80"
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-white/60"}`}>
                        {feature.description}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? "rotate-90" : ""
                      } ${isDegenMode ? "text-green-400" : "text-white/60"}`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Side - Dynamic Demo */}
          <div
            className={`rounded-2xl p-6 transition-all duration-500 hover-lift ${
              isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className={`font-semibold text-lg ${isDegenMode ? "terminal-text" : "text-white"}`}>
                {features[activeFeature as keyof typeof features].title}
              </h3>
              <div className="flex items-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full animate-pulse ${isDegenMode ? "bg-green-400" : "bg-green-400"}`}
                />
                <span className={`text-sm font-medium ${isDegenMode ? "terminal-text" : "text-green-400"}`}>
                  Live
                </span>
              </div>
            </div>
            <div className={`rounded-xl p-4 mb-6 ${isDegenMode ? "bg-black/50 terminal-border" : "bg-black/50 border border-green-900/30"}`}>
              <TypewriterEffect words={features[activeFeature as keyof typeof features].prompts} />
            </div>
            {features[activeFeature as keyof typeof features].demo}
          </div>
        </div>
      </div>
    </section>
  )
}