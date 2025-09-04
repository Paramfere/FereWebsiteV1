"use client"

export default function FeaturesSection() {
  const features = [
    { emoji: "🧠", title: "AI Analysis", desc: "94.7% accuracy" },
    { emoji: "⚡", title: "Lightning Fast", desc: "<50ms execution" },
    { emoji: "🛡️", title: "Risk Management", desc: "Auto protection" },
  ]

  return (
    <section className="py-24 bg-black">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything you need to <span className="text-emerald-500">trade smarter</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-4">{feature.emoji}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Live Market Preview */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Live Markets</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-500 text-sm">Live</span>
            </div>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {[
              { name: "BTC", price: "$43,250", change: "+2.4%", logo: "/tokens/btc.png" },
              { name: "ETH", price: "$2,680", change: "+1.8%", logo: "/tokens/eth.png" },
              { name: "SOL", price: "$172", change: "+4.2%", logo: "/tokens/sol.png" },
              { name: "PEPE", price: "$0.000014", change: "+15.8%", logo: "/tokens/pepe.png" },
              { name: "WIF", price: "$2.34", change: "-2.1%", logo: "/tokens/wif.png" },
              { name: "BONK", price: "$0.000023", change: "+8.5%", logo: "/tokens/bonk.png" },
            ].map((token, index) => (
              <div key={index} className="text-center">
                <img
                  src={token.logo || "/placeholder.svg"}
                  alt={token.name}
                  className="w-10 h-10 mx-auto mb-2 rounded-full"
                />
                <div className="text-white text-sm font-medium">{token.name}</div>
                <div className="text-gray-400 text-xs">{token.price}</div>
                <div className={`text-xs ${token.change.startsWith("+") ? "text-emerald-500" : "text-red-500"}`}>
                  {token.change}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
