"use client"

import { TrendingUp, TrendingDown } from "lucide-react"

export default function TradingSection() {
  const tokens = [
    { name: "BTC", price: "$43,250", change: "+2.4%", logo: "/tokens/btc.png", positive: true },
    { name: "ETH", price: "$2,680", change: "+1.8%", logo: "/tokens/eth.png", positive: true },
    { name: "SOL", price: "$172", change: "+4.2%", logo: "/tokens/sol.png", positive: true },
    { name: "PEPE", price: "$0.000014", change: "+15.8%", logo: "/tokens/pepe.png", positive: true },
    { name: "WIF", price: "$2.34", change: "-2.1%", logo: "/tokens/wif.png", positive: false },
    { name: "BONK", price: "$0.000023", change: "+8.5%", logo: "/tokens/bonk.png", positive: true },
  ]

  return (
    <section className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything you need to <span className="text-emerald-500">trade smarter</span>
          </h2>
          <p className="text-gray-400 text-lg">AI-powered insights for modern crypto trading</p>
        </div>

        {/* Live Trading Data */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold text-white">Live Market Data</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-500 text-sm">Live</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {tokens.map((token, index) => (
              <div key={index} className="text-center">
                <img
                  src={token.logo || "/placeholder.svg"}
                  alt={token.name}
                  className="w-12 h-12 mx-auto mb-3 rounded-full"
                />
                <div className="text-white font-medium mb-1">{token.name}</div>
                <div className="text-gray-400 text-sm mb-2">{token.price}</div>
                <div
                  className={`flex items-center justify-center space-x-1 text-sm ${
                    token.positive ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {token.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{token.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Features - Simplified */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🧠</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">AI Analysis</h3>
            <p className="text-gray-400">Advanced algorithms with 94.7% accuracy</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Lightning Fast</h3>
            <p className="text-gray-400">Execute trades in under 50ms</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Risk Management</h3>
            <p className="text-gray-400">Automated protection and optimization</p>
          </div>
        </div>
      </div>
    </section>
  )
}
