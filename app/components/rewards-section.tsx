"use client"

import { Trophy, Zap, ArrowRight, TrendingUp, Users, Share2 } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"

export default function RewardsSection() {
  const { isDegenMode } = useDegenMode()

  const ranks = [
    { name: "Bronze", icon: Zap, points: "0", rewards: "5% bonus", color: "amber-600", active: false },
    { name: "Silver", icon: TrendingUp, points: "1K", rewards: "10% bonus", color: "gray-400", active: false },
    { name: "Gold", icon: Users, points: "5K", rewards: "15% bonus", color: "yellow-500", active: true },
    { name: "Diamond", icon: Trophy, points: "15K", rewards: "25% bonus", color: "blue-400", active: false },
  ]

  return (
    <section id="rewards" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
            Earn <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">FERE Rewards</span>
          </h2>
          <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-gray-400"}`}>
            Every action earns you FERE points and exclusive rewards
          </p>
        </div>

        {/* Unified Rewards System */}
        <div
          className={`rounded-2xl p-6 shadow-xl mb-12 ${
            isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Rewards Visualization */}
            <div className="space-y-6">
              <div className="text-center">
                <div
                  className={`inline-flex items-center space-x-2.5 px-5 py-3 rounded-xl mb-4 ${
                    isDegenMode ? "terminal-bg terminal-border scan-line" : "glass-morphism border-emerald-500/30"
                  }`}
                >
                  <Zap className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
                  <div>
                    <div className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                      Your FERE Points
                    </div>
                    <div className={`text-xl font-bold ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                      8,247
                    </div>
                  </div>
                </div>
              </div>

              {/* Rank Progression */}
              <div className="grid grid-cols-2 gap-3">
                {ranks.map((rank, index) => {
                  const Icon = rank.icon
                  return (
                    <div
                      key={index}
                      className={`p-3 rounded-lg text-center transition-all duration-300 hover-lift ${
                        rank.active
                          ? isDegenMode
                            ? "terminal-bg terminal-border scan-line"
                            : "glass-morphism border-yellow-500/30"
                          : isDegenMode
                            ? "bg-gray-900/20 border border-gray-800"
                            : "glass-morphism"
                      }`}
                    >
                      <Icon
                        className={`w-7 h-7 mx-auto mb-1.5 ${isDegenMode ? "text-green-400" : `text-${rank.color}`}`}
                      />
                      <div
                        className={`font-bold text-sm ${
                          rank.active
                            ? isDegenMode
                              ? "terminal-text"
                              : "text-white"
                            : isDegenMode
                              ? "text-gray-300"
                              : "text-gray-300"
                        }`}
                      >
                        {rank.name}
                      </div>
                      <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                        {rank.points} points
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Earning Methods */}
            <div className="space-y-5">
              <h3 className={`text-xl font-bold mb-4 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                How to Earn Points
              </h3>

              <div className="space-y-3">
                <div
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/10 border border-emerald-500/20"
                  }`}
                >
                  <TrendingUp className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
                  <div>
                    <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                      Trading Activity
                    </div>
                    <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                      10 points per trade + volume bonuses
                    </div>
                  </div>
                  <div className={`ml-auto font-bold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                    +10
                  </div>
                </div>

                <div
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-purple-500/10 border border-purple-500/20"
                  }`}
                >
                  <Share2 className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
                  <div>
                    <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                      Strategy Sharing
                    </div>
                    <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                      50 points per share + engagement bonuses
                    </div>
                  </div>
                  <div className={`ml-auto font-bold text-sm ${isDegenMode ? "text-green-400" : "text-purple-400"}`}>
                    +50
                  </div>
                </div>

                <div
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-blue-500/10 border border-blue-500/20"
                  }`}
                >
                  <Users className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-blue-400"}`} />
                  <div>
                    <div className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                      Referral Program
                    </div>
                    <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                      500 points + 10% lifetime commission
                    </div>
                  </div>
                  <div className={`ml-auto font-bold text-sm ${isDegenMode ? "text-green-400" : "text-blue-400"}`}>
                    +500
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-gray-700/50">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-gray-400 text-sm ${isDegenMode ? "terminal-text opacity-80" : ""}`}>
                    Current Tier Benefits
                  </span>
                  <span className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-yellow-500"}`}>
                    Gold Tier
                  </span>
                </div>
                <div
                  className={`rounded-xl p-4 ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-yellow-500/10 border border-yellow-500/20"
                  }`}
                >
                  <div className={`font-semibold text-sm mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    15% Bonus on All Rewards
                  </div>
                  <div className={`text-xs ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    Enhanced copy fees, priority support, and exclusive alpha access
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => window.open("/waitlist", "_blank")}
            className={`group px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-300 inline-flex items-center space-x-2 shadow-md hover-lift ${
              isDegenMode
                ? "terminal-border terminal-text bg-black hover:bg-green-500/10 hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
                : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black hover:shadow-emerald-500/20"
            }`}
          >
            <span>Start Earning Rewards</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
