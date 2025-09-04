"use client"

import { Users, Heart, MessageSquare, Repeat2, TrendingUp } from "lucide-react"
import { useState } from "react"
import { useDegenMode } from "./degen-mode-provider"

export default function CommunitySection() {
  const [activeTab, setActiveTab] = useState("connect")
  const { isDegenMode } = useDegenMode()

  const feedPosts = [
    {
      user: "@cryptowhale",
      content: "Just hit 200% ROI with my Alpha Hunter bot on @fereai! Sharing the strategy for 15% copy fees 🚀",
      time: "2h",
      likes: 247,
      replies: 32,
      reposts: 18,
      verified: true,
    },
    {
      user: "@defi_degen",
      content:
        "FERE's AI called the SOL pump 3 hours early. This platform is absolutely game-changing for crypto intelligence 🧠",
      time: "4h",
      likes: 189,
      replies: 43,
      reposts: 25,
      verified: false,
    },
    {
      user: "@yield_farmer",
      content:
        "My Risk Guardian bot is keeping my portfolio safe while I sleep. Already earned $1.2K in copy fees this month 😴💰",
      time: "6h",
      likes: 134,
      replies: 17,
      reposts: 12,
      verified: true,
    },
    {
      user: "@meme_lord",
      content: "Sniped PEPE at perfect entry using FERE's alpha alerts. Up 45% in 2 hours! This AI is insane 🐸",
      time: "8h",
      likes: 298,
      replies: 56,
      reposts: 34,
      verified: false,
    },
  ]

  const leaderboard = [
    { rank: 1, user: "@alpha_king", roi: "+342%", followers: "12.3K", fees: "$8.9K" },
    { rank: 2, user: "@bot_master", roi: "+289%", followers: "9.8K", fees: "$6.7K" },
    { rank: 3, user: "@crypto_sage", roi: "+234%", followers: "7.2K", fees: "$5.1K" },
    { rank: 4, user: "@yield_hunter", roi: "+198%", followers: "5.9K", fees: "$4.2K" },
    { rank: 5, user: "@defi_wizard", roi: "+176%", followers: "4.8K", fees: "$3.8K" },
  ]

  const tabs = [
    { id: "connect", label: "Connect", icon: Users },
    { id: "feed", label: "Community Feed", icon: MessageSquare },
    { id: "leaderboard", label: "Top Traders", icon: TrendingUp },
  ]

  return (
    <section id="community" className="py-20 bg-gradient-to-b from-black via-[#102d19] to-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white">
            Join the <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">Community</span>
          </h2>
          <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-gray-400"}`}>
            50K+ traders sharing strategies and earning together
          </p>
        </div>

        {/* Full-width Interactive Community Hub */}
        <div
          className={`rounded-2xl overflow-hidden shadow-xl ${
            isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
          }`}
        >
          {/* Tab Navigation */}
          <div
            className={`flex border-b ${isDegenMode ? "terminal-border bg-black/50" : "border-white/10 bg-black/20"}`}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 py-4 text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? isDegenMode
                        ? "text-green-400 bg-green-500/10 border-b-2 border-green-400"
                        : "text-white bg-white/5 border-b-2 border-emerald-400"
                      : isDegenMode
                        ? "text-gray-400 hover:text-green-300"
                        : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "connect" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div
                  className={`rounded-xl p-5 text-center hover-lift ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-blue-500/10 border border-blue-500/20"
                  }`}
                >
                  <img src="/platforms/telegram.svg" alt="Telegram" className="w-10 h-10 mx-auto mb-3" />
                  <h4 className={`font-bold text-base mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    Telegram
                  </h4>
                  <p className={`text-sm mb-3 ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    15K+ active traders sharing signals
                  </p>
                  <button
                    onClick={() => window.open("https://t.me/fereai", "_blank")}
                    className={`w-full py-2 rounded-lg font-medium text-sm transition-colors ${
                      isDegenMode
                        ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                        : "bg-blue-500 hover:bg-blue-600 text-white"
                    }`}
                  >
                    Join Channel
                  </button>
                </div>

                <div
                  className={`rounded-xl p-5 text-center hover-lift ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-purple-500/10 border border-purple-500/20"
                  }`}
                >
                  <img src="/platforms/discord.svg" alt="Discord" className="w-10 h-10 mx-auto mb-3" />
                  <h4 className={`font-bold text-base mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    Discord
                  </h4>
                  <p className={`text-sm mb-3 ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    Real-time strategy discussions
                  </p>
                  <button
                    onClick={() => window.open("https://discord.gg/fereai", "_blank")}
                    className={`w-full py-2 rounded-lg font-medium text-sm transition-colors ${
                      isDegenMode
                        ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                        : "bg-purple-500 hover:bg-purple-600 text-white"
                    }`}
                  >
                    Join Server
                  </button>
                </div>

                <div
                  className={`rounded-xl p-5 text-center hover-lift ${
                    isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/10 border border-emerald-500/20"
                  }`}
                >
                  <img src="/platforms/farcaster.svg" alt="Farcaster" className="w-10 h-10 mx-auto mb-3" />
                  <h4 className={`font-bold text-base mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    Farcaster
                  </h4>
                  <p className={`text-sm mb-3 ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`}>
                    Follow for alpha and updates
                  </p>
                  <button
                    onClick={() => window.open("https://farcaster.com/fereai", "_blank")}
                    className={`w-full py-2 rounded-lg font-medium text-sm transition-colors ${
                      isDegenMode
                        ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                        : "bg-emerald-500 hover:bg-emerald-600 text-black"
                    }`}
                  >
                    Follow Us
                  </button>
                </div>
              </div>
            )}

            {activeTab === "feed" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="space-y-4">
                  <h3 className={`text-lg font-bold mb-3 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    Latest from Traders
                  </h3>
                  {feedPosts.slice(0, 2).map((post, index) => (
                    <div
                      key={index}
                      className={`rounded-xl p-4 hover-lift ${
                        isDegenMode ? "terminal-bg terminal-border" : "glass-morphism hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center ${
                            isDegenMode ? "bg-green-500/20" : "bg-gradient-to-br from-purple-500 to-emerald-400"
                          }`}
                        >
                          <span className={`text-sm font-bold ${isDegenMode ? "terminal-text" : "text-white"}`}>
                            {post.user[1].toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1.5">
                            <span className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                              {post.user}
                            </span>
                            {post.verified && (
                              <div
                                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                                  isDegenMode ? "bg-green-500" : "bg-blue-500"
                                }`}
                              >
                                <span className={`text-white text-xs ${isDegenMode ? "font-mono" : ""}`}>✓</span>
                              </div>
                            )}
                            <span className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                              •
                            </span>
                            <span className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                              {post.time}
                            </span>
                          </div>
                          <p
                            className={`text-sm mb-2 leading-relaxed ${isDegenMode ? "terminal-text opacity-80" : "text-gray-200"}`}
                          >
                            {post.content}
                          </p>
                          <div
                            className={`flex items-center space-x-5 ${
                              isDegenMode ? "terminal-text opacity-70" : "text-gray-400"
                            }`}
                          >
                            <button className="flex items-center space-x-1 hover:text-red-400 transition-colors">
                              <Heart className="w-3.5 h-3.5" />
                              <span className="text-xs">{post.likes}</span>
                            </button>
                            <button className="flex items-center space-x-1 hover:text-blue-400 transition-colors">
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span className="text-xs">{post.replies}</span>
                            </button>
                            <button className="flex items-center space-x-1 hover:text-emerald-400 transition-colors">
                              <Repeat2 className="w-3.5 h-3.5" />
                              <span className="text-xs">{post.reposts}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className={`text-lg font-bold mb-3 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                    Trending Strategies
                  </h3>
                  {feedPosts.slice(2, 4).map((post, index) => (
                    <div
                      key={index}
                      className={`rounded-xl p-4 hover-lift ${
                        isDegenMode ? "terminal-bg terminal-border" : "glass-morphism hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center ${
                            isDegenMode ? "bg-green-500/20" : "bg-gradient-to-br from-purple-500 to-emerald-400"
                          }`}
                        >
                          <span className={`text-sm font-bold ${isDegenMode ? "terminal-text" : "text-white"}`}>
                            {post.user[1].toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1.5">
                            <span className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                              {post.user}
                            </span>
                            {post.verified && (
                              <div
                                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                                  isDegenMode ? "bg-green-500" : "bg-blue-500"
                                }`}
                              >
                                <span className={`text-white text-xs ${isDegenMode ? "font-mono" : ""}`}>✓</span>
                              </div>
                            )}
                            <span className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                              •
                            </span>
                            <span className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                              {post.time}
                            </span>
                          </div>
                          <p
                            className={`text-sm mb-2 leading-relaxed ${isDegenMode ? "terminal-text opacity-80" : "text-gray-200"}`}
                          >
                            {post.content}
                          </p>
                          <div
                            className={`flex items-center space-x-5 ${
                              isDegenMode ? "terminal-text opacity-70" : "text-gray-400"
                            }`}
                          >
                            <button className="flex items-center space-x-1 hover:text-red-400 transition-colors">
                              <Heart className="w-3.5 h-3.5" />
                              <span className="text-xs">{post.likes}</span>
                            </button>
                            <button className="flex items-center space-x-1 hover:text-blue-400 transition-colors">
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span className="text-xs">{post.replies}</span>
                            </button>
                            <button className="flex items-center space-x-1 hover:text-emerald-400 transition-colors">
                              <Repeat2 className="w-3.5 h-3.5" />
                              <span className="text-xs">{post.reposts}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "leaderboard" && (
              <div>
                <h3 className={`text-lg font-bold mb-5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
                  Top Performing Traders
                </h3>
                <div
                  className={`rounded-xl overflow-hidden ${
                    isDegenMode ? "terminal-bg terminal-border" : "glass-morphism"
                  }`}
                >
                  <div
                    className={`grid grid-cols-5 gap-4 p-3.5 border-b ${
                      isDegenMode ? "terminal-border bg-black/50" : "border-white/10 bg-white/5"
                    } text-gray-400 text-xs font-medium`}
                  >
                    <span>Rank</span>
                    <span>Trader</span>
                    <span>30d ROI</span>
                    <span>Followers</span>
                    <span>Copy Fees</span>
                  </div>
                  {leaderboard.map((trader, index) => (
                    <div
                      key={index}
                      className={`grid grid-cols-5 gap-4 p-3.5 border-b ${
                        isDegenMode ? "terminal-border" : "border-white/5"
                      } hover:bg-white/5 transition-colors`}
                    >
                      <div className="flex items-center space-x-1.5">
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                            trader.rank === 1
                              ? isDegenMode
                                ? "bg-green-500 text-black"
                                : "bg-yellow-500 text-black"
                              : trader.rank === 2
                                ? isDegenMode
                                  ? "bg-green-400 text-black"
                                  : "bg-gray-400 text-black"
                                : trader.rank === 3
                                  ? isDegenMode
                                    ? "bg-green-300 text-black"
                                    : "bg-amber-600 text-white"
                                  : isDegenMode
                                    ? "bg-gray-800 text-green-400"
                                    : "bg-gray-600 text-white"
                          }`}
                        >
                          {trader.rank}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            isDegenMode ? "bg-green-500/20" : "bg-gradient-to-br from-purple-500 to-emerald-400"
                          }`}
                        >
                          <span className={`text-xs font-bold ${isDegenMode ? "terminal-text" : "text-white"}`}>
                            {trader.user[1].toUpperCase()}
                          </span>
                        </div>
                        <span className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                          {trader.user}
                        </span>
                      </div>
                      <span className={`font-bold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
                        {trader.roi}
                      </span>
                      <span className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-300"}`}>
                        {trader.followers}
                      </span>
                      <span className={`font-semibold text-sm ${isDegenMode ? "text-green-400" : "text-purple-400"}`}>
                        {trader.fees}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
