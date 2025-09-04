"use client"

import { TrendingUp, TrendingDown, BarChart3, Brain, Target, Activity } from "lucide-react"
import { useDegenMode } from "../degen-mode-provider"

interface ResearchTabProps {
  data: { updated: boolean; data: string | null; token: string; analysis: string }
}

export default function ResearchTab({ data }: ResearchTabProps) {
  const { isDegenMode } = useDegenMode()

  if (!data.updated) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto ${
              isDegenMode
                ? "bg-green-500/20 border border-green-500/30"
                : "bg-gradient-to-br from-purple-500/20 to-emerald-400/20"
            }`}
          >
            <BarChart3 className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
          </div>
          <h3 className={`text-lg font-semibold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Deep Research Hub
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Select a token from discovery to view comprehensive analysis
          </p>
        </div>
      </div>
    )
  }

  const tokenData = {
    SOL: {
      price: "$172.45",
      change24h: "4.2%",
      change7d: "-5.1%",
      marketCap: "$79.6B",
      volume: "$2.1B",
      transactions: "2.5M/day",
      sentiment: 85,
      rsi: 65,
      support: "$165.20",
      resistance: "$185.50",
      logo: "/tokens/sol.png",
    },
    PEPE: {
      price: "$0.000014",
      change24h: "15.8%",
      change7d: "23.4%",
      marketCap: "$5.9B",
      volume: "$890M",
      transactions: "890K/day",
      sentiment: 92,
      rsi: 78,
      support: "$0.000012",
      resistance: "$0.000016",
      logo: "/tokens/pepe.png",
    },
    WIF: {
      price: "$2.34",
      change24h: "8.5%",
      change7d: "12.1%",
      marketCap: "$2.3B",
      volume: "$456M",
      transactions: "456K/day",
      sentiment: 78,
      rsi: 58,
      support: "$2.10",
      resistance: "$2.50",
      logo: "/tokens/wif.png",
    },
  }

  const token = data.token as keyof typeof tokenData
  const info = tokenData[token] || tokenData.SOL

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-xl font-bold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            {token} Deep Analysis
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            AI-powered comprehensive research
          </p>
        </div>
        <div
          className={`flex items-center space-x-1.5 rounded-full px-3 py-1.5 ${
            isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/20 border border-emerald-500/30"
          }`}
        >
          <Brain className={`w-3.5 h-3.5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
          <span className={`text-xs font-medium ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
            AI Analysis
          </span>
        </div>
      </div>

      {/* Price Overview */}
      <div
        className={`rounded-xl p-5 ${isDegenMode ? "terminal-bg terminal-border" : "glass-morphism border-white/10"}`}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-3">
            <img src={info.logo || "/placeholder.svg"} alt={token} className="w-10 h-10 rounded-full" />
            <div>
              <h4 className={`text-xl font-bold ${isDegenMode ? "terminal-text" : "text-white"}`}>{info.price}</h4>
              <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>{token}</p>
            </div>
          </div>
          <div className="text-right">
            <div
              className={`flex items-center space-x-1 mb-1 ${
                info.change24h.startsWith("-")
                  ? isDegenMode
                    ? "text-red-400"
                    : "text-red-400"
                  : isDegenMode
                    ? "text-green-400"
                    : "text-emerald-400"
              }`}
            >
              {info.change24h.startsWith("-") ? (
                <TrendingDown className="w-4 h-4" />
              ) : (
                <TrendingUp className="w-4 h-4" />
              )}
              <span className="font-semibold text-base">{info.change24h} 24H</span>
            </div>
            <div
              className={`flex items-center space-x-1 text-sm ${
                info.change7d.startsWith("-")
                  ? isDegenMode
                    ? "text-red-400"
                    : "text-red-400"
                  : isDegenMode
                    ? "text-green-400"
                    : "text-emerald-400"
              }`}
            >
              {info.change7d.startsWith("-") ? (
                <TrendingDown className="w-3 h-3" />
              ) : (
                <TrendingUp className="w-3 h-3" />
              )}
              <span>{info.change7d} 7D</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Market Cap", value: info.marketCap },
            { label: "24H Volume", value: info.volume },
            { label: "Daily Txns", value: info.transactions },
            { label: "RSI", value: info.rsi.toString() },
          ].map((metric, index) => (
            <div key={index} className={`rounded-lg p-3 ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
              <p className={`text-xs mb-0.5 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                {metric.label}
              </p>
              <p className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>{metric.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Analysis */}
      <div
        className={`rounded-xl p-5 ${
          isDegenMode
            ? "terminal-bg terminal-border"
            : "bg-gradient-to-br from-purple-500/10 to-emerald-400/10 border border-purple-500/20"
        }`}
      >
        <div className="flex items-center space-x-2.5 mb-3">
          <Brain className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
          <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
            AI Analysis Report
          </h4>
        </div>
        <p className={`leading-relaxed mb-3 text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-200"}`}>
          {data.analysis}
        </p>

        {/* Sentiment Gauge */}
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm mb-0.5 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
              AI Sentiment Score
            </p>
            <div className="flex items-center space-x-2.5">
              <div className={`w-28 h-2.5 rounded-full overflow-hidden ${isDegenMode ? "bg-gray-800" : "bg-gray-700"}`}>
                <div
                  className={`h-full rounded-full ${
                    info.sentiment >= 80
                      ? isDegenMode
                        ? "bg-green-400"
                        : "bg-gradient-to-r from-emerald-400 to-emerald-500"
                      : info.sentiment >= 60
                        ? isDegenMode
                          ? "bg-yellow-400"
                          : "bg-yellow-400"
                        : isDegenMode
                          ? "bg-red-400"
                          : "bg-red-400"
                  }`}
                  style={{ width: `${info.sentiment}%` }}
                />
              </div>
              <span className={`font-semibold text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                {info.sentiment}%
              </span>
            </div>
          </div>
          <div
            className={`px-3 py-1.5 rounded-full text-sm font-medium ${
              info.sentiment >= 80
                ? isDegenMode
                  ? "terminal-bg terminal-border text-green-400"
                  : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : info.sentiment >= 60
                  ? isDegenMode
                    ? "terminal-bg terminal-border text-yellow-400"
                    : "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                  : isDegenMode
                    ? "terminal-bg terminal-border text-red-400"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
            }`}
          >
            {info.sentiment >= 80 ? "Bullish" : info.sentiment >= 60 ? "Neutral" : "Bearish"}
          </div>
        </div>
      </div>

      {/* Technical Levels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          className={`rounded-xl p-5 ${
            isDegenMode
              ? "terminal-bg terminal-border"
              : "bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border border-emerald-500/20"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <Target className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>Support Level</h4>
          </div>
          <p className={`text-xl font-bold mb-1.5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
            {info.support}
          </p>
          <p className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-emerald-200"}`}>
            Strong buying interest expected
          </p>
        </div>

        <div
          className={`rounded-xl p-5 ${
            isDegenMode
              ? "terminal-bg terminal-border"
              : "bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <Activity className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-red-400"}`} />
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
              Resistance Level
            </h4>
          </div>
          <p className={`text-xl font-bold mb-1.5 ${isDegenMode ? "text-green-400" : "text-red-400"}`}>
            {info.resistance}
          </p>
          <p className={`text-sm ${isDegenMode ? "text-green-300 opacity-70" : "text-red-200"}`}>
            Key breakout level to watch
          </p>
        </div>
      </div>
    </div>
  )
}
