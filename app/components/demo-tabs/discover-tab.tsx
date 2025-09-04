"use client"

import { TrendingUp, TrendingDown, Activity, Bell, Sparkles, Search } from "lucide-react"
import { useDegenMode } from "../degen-mode-provider"

interface DiscoverTabProps {
  data: { updated: boolean; data: string | null }
}

export default function DiscoverTab({ data }: DiscoverTabProps) {
  const { isDegenMode } = useDegenMode()

  if (!data.updated) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto ${
              isDegenMode
                ? "bg-green-500/20 border border-green-500/30"
                : "bg-gradient-to-br from-emerald-500/20 to-teal-400/20"
            }`}
          >
            <Search className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
          </div>
          <h3 className={`text-lg font-semibold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Market Discovery
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Ask Fere AI to discover trending tokens and hidden gems.
          </p>
        </div>
      </div>
    )
  }

  const coins = [
    {
      rank: 1,
      token: "SOL",
      name: "Solana",
      price: "$172.45",
      marketCap: "$79.6B",
      change1h: "0.8%",
      change1d: "4.2%",
      mentions: "1.2M",
      trending: data.data === "volume",
      sentiment: 85,
      logo: "/tokens/sol.png",
    },
    {
      rank: 2,
      token: "PEPE",
      name: "Pepe",
      price: "$0.000014",
      marketCap: "$5.9B",
      change1h: "-1.2%",
      change1d: "15.8%",
      mentions: "890K",
      trending: data.data === "trending",
      sentiment: 92,
      logo: "/tokens/pepe.png",
    },
    {
      rank: 3,
      token: "WIF",
      name: "Dogwifhat",
      price: "$2.34",
      marketCap: "$2.3B",
      change1h: "2.1%",
      change1d: "8.5%",
      mentions: "456K",
      trending: data.data === "lowcaps",
      sentiment: 78,
      logo: "/tokens/wif.png",
    },
    {
      rank: 4,
      token: "BONK",
      name: "Bonk",
      price: "$0.000023",
      marketCap: "$1.8B",
      change1h: "-0.5%",
      change1d: "12.3%",
      mentions: "234K",
      trending: false,
      sentiment: 65,
      logo: "/tokens/bonk.png",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-xl font-bold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Market Discovery
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Real-time trending analysis powered by AI
          </p>
        </div>
        <div
          className={`flex items-center space-x-1.5 rounded-full px-3 py-1.5 ${
            isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/20 border border-emerald-500/30"
          }`}
        >
          <Activity className={`w-3.5 h-3.5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
          <span className={`text-xs font-medium ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>Live</span>
        </div>
      </div>

      {/* Trending Table */}
      <div
        className={`rounded-xl overflow-hidden ${
          isDegenMode ? "terminal-bg terminal-border" : "glass-morphism border-white/10"
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead
              className={`${isDegenMode ? "bg-black/50 terminal-border border-b" : "bg-white/5 border-b border-white/10"}`}
            >
              <tr className={`${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}>
                <th className="px-4 py-3 text-left text-xs font-medium">Rank</th>
                <th className="px-4 py-3 text-left text-xs font-medium">Token</th>
                <th className="px-4 py-3 text-right text-xs font-medium">Price</th>
                <th className="px-4 py-3 text-right text-xs font-medium">Market Cap</th>
                <th className="px-4 py-3 text-right text-xs font-medium">1H%</th>
                <th className="px-4 py-3 text-right text-xs font-medium">24H%</th>
                <th className="px-4 py-3 text-right text-xs font-medium">Social</th>
                <th className="px-4 py-3 text-right text-xs font-medium">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin, index) => (
                <tr
                  key={coin.token}
                  className={`border-b ${isDegenMode ? "terminal-border" : "border-white/5"} hover:bg-white/5 transition-colors ${
                    coin.trending
                      ? isDegenMode
                        ? "bg-green-500/10"
                        : "bg-gradient-to-r from-purple-500/10 to-emerald-500/10 border-purple-500/20"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-1.5">
                      <span className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-gray-300"}`}>
                        {coin.rank}
                      </span>
                      {coin.trending && (
                        <Sparkles className={`w-3.5 h-3.5 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2.5">
                      <img src={coin.logo || "/placeholder.svg"} alt={coin.token} className="w-7 h-7 rounded-full" />
                      <div>
                        <div className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                          {coin.token}
                        </div>
                        <div className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                          {coin.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}
                  >
                    {coin.price}
                  </td>
                  <td
                    className={`px-4 py-3 text-right text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}
                  >
                    {coin.marketCap}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div
                      className={`flex items-center justify-end space-x-1 text-sm ${
                        coin.change1h.startsWith("-")
                          ? isDegenMode
                            ? "text-red-400"
                            : "text-red-400"
                          : isDegenMode
                            ? "text-green-400"
                            : "text-emerald-400"
                      }`}
                    >
                      {coin.change1h.startsWith("-") ? (
                        <TrendingDown className="w-3 h-3" />
                      ) : (
                        <TrendingUp className="w-3 h-3" />
                      )}
                      <span className="font-medium">{coin.change1h}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div
                      className={`flex items-center justify-end space-x-1 text-sm ${
                        coin.change1d.startsWith("-")
                          ? isDegenMode
                            ? "text-red-400"
                            : "text-red-400"
                          : isDegenMode
                            ? "text-green-400"
                            : "text-emerald-400"
                      }`}
                    >
                      {coin.change1d.startsWith("-") ? (
                        <TrendingDown className="w-3 h-3" />
                      ) : (
                        <TrendingUp className="w-3 h-3" />
                      )}
                      <span className="font-medium">{coin.change1d}</span>
                    </div>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-medium text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}
                  >
                    {coin.mentions}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <div
                        className={`w-10 h-1.5 rounded-full overflow-hidden ${isDegenMode ? "bg-gray-800" : "bg-gray-700"}`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            coin.sentiment >= 80
                              ? isDegenMode
                                ? "bg-green-400"
                                : "bg-emerald-400"
                              : coin.sentiment >= 60
                                ? isDegenMode
                                  ? "bg-yellow-400"
                                  : "bg-yellow-400"
                                : isDegenMode
                                  ? "bg-red-400"
                                  : "bg-red-400"
                          }`}
                          style={{ width: `${coin.sentiment}%` }}
                        />
                      </div>
                      <span className={`text-xs w-7 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                        {coin.sentiment}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          className={`rounded-xl p-5 ${
            isDegenMode ? "terminal-bg terminal-border" : "bg-blue-500/20 to-blue-600/20 border border-blue-500/30"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <Activity className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-blue-400"}`} />
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>AI Signals</h4>
          </div>
          <p className={`text-sm mb-2.5 ${isDegenMode ? "text-green-300 opacity-70" : "text-blue-100"}`}>
            $SOL showing strong institutional accumulation patterns
          </p>
          <div className={`text-xs ${isDegenMode ? "text-green-400" : "text-blue-300"}`}>Confidence: 94%</div>
        </div>

        <div
          className={`rounded-xl p-5 ${
            isDegenMode
              ? "terminal-bg terminal-border"
              : "bg-purple-500/20 to-purple-600/20 border border-purple-500/30"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <Bell className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>Smart Alerts</h4>
          </div>
          <p className={`text-sm mb-2.5 ${isDegenMode ? "text-green-300 opacity-70" : "text-purple-100"}`}>
            3 new opportunities detected in DeFi sector
          </p>
          <div className={`text-xs ${isDegenMode ? "text-green-400" : "text-purple-300"}`}>Updated 2 min ago</div>
        </div>
      </div>
    </div>
  )
}
