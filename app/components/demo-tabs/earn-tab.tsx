"use client"

import { Bot, Share2, Settings, Pause } from "lucide-react"
import { useDegenMode } from "../degen-mode-provider"

interface EarnTabProps {
  data: { updated: boolean; data: string | null; deployed: boolean; agent: any }
}

export default function EarnTab({ data }: EarnTabProps) {
  const { isDegenMode } = useDegenMode()

  if (!data.updated || !data.deployed || !data.agent) {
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
            <Bot className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
          </div>
          <h3 className={`text-lg font-semibold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Autonomous Earning
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Ask Fere AI to deploy an agent and start earning passively.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-lg font-bold mb-1 ${isDegenMode ? "terminal-text" : "text-white"}`}>My Trading Agent</h3>
          <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Autonomous AI agent working for you
          </p>
        </div>
        <div
          className={`flex items-center space-x-1 rounded-full px-2 py-1 ${
            isDegenMode ? "terminal-bg terminal-border" : "bg-emerald-500/20 border border-emerald-500/30"
          }`}
        >
          <Bot className={`w-3 h-3 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
          <span className={`text-xs font-medium ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>Active</span>
        </div>
      </div>

      {/* Deployed Agent */}
      <div
        className={`rounded-xl p-4 ${
          isDegenMode
            ? "terminal-bg terminal-border"
            : "bg-gradient-to-br from-purple-500/10 to-emerald-400/10 border border-purple-500/20"
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2.5">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                isDegenMode ? "bg-green-500/20" : "bg-gradient-to-br from-purple-500 to-emerald-400"
              }`}
            >
              <Bot className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-white"}`} />
            </div>
            <div>
              <h4 className={`text-base font-bold ${isDegenMode ? "terminal-text" : "text-white"}`}>
                {data.agent.name}
              </h4>
              <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                Deployed 2 minutes ago
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-1.5">
            <button
              className={`p-1.5 rounded-lg transition-colors ${
                isDegenMode ? "bg-green-500/20 hover:bg-green-500/30" : "bg-emerald-500/20 hover:bg-emerald-500/30"
              }`}
            >
              <Pause className={`w-3 h-3 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
            </button>
            <button
              className={`p-1.5 rounded-lg transition-colors ${
                isDegenMode ? "bg-gray-800/50 hover:bg-gray-700/50" : "bg-gray-500/20 hover:bg-gray-500/30"
              }`}
            >
              <Settings className={`w-3 h-3 ${isDegenMode ? "text-green-400" : "text-gray-400"}`} />
            </button>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-3">
          <div className={`rounded-lg p-2.5 text-center ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
            <p className={`text-base font-bold ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>
              +{data.agent.roi}
            </p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Expected ROI</p>
          </div>
          <div className={`rounded-lg p-2.5 text-center ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
            <p className={`text-base font-bold ${isDegenMode ? "terminal-text" : "text-white"}`}>$1,000</p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Initial Capital</p>
          </div>
          <div className={`rounded-lg p-2.5 text-center ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
            <p className={`text-base font-bold ${isDegenMode ? "text-green-400" : "text-blue-400"}`}>0</p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Active Trades</p>
          </div>
          <div className={`rounded-lg p-2.5 text-center ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
            <p className={`text-base font-bold ${isDegenMode ? "text-green-400" : "text-purple-400"}`}>
              {data.agent.risk}
            </p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Risk Level</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className={`rounded-lg p-3 mb-3 ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
          <h5 className={`font-semibold text-sm mb-2 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Recent Activity
          </h5>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className={`${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}>
                Agent deployed successfully
              </span>
              <span className={`${isDegenMode ? "text-green-400" : "text-blue-400"}`}>Just now</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className={`${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}>
                Scanning 500+ tokens...
              </span>
              <span className={`${isDegenMode ? "text-green-400" : "text-yellow-400"}`}>Active</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className={`${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}>
                Risk parameters configured
              </span>
              <span className={`${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>Complete</span>
            </div>
          </div>
        </div>

        {/* Share Performance */}
        <div
          className={`flex items-center justify-between pt-3 border-t ${
            isDegenMode ? "terminal-border" : "border-white/10"
          }`}
        >
          <div>
            <p className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>Share your agent</p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
              Earn 15% copy fees from followers
            </p>
          </div>
          <button
            className={`flex items-center space-x-1 rounded-lg px-2.5 py-1.5 text-xs font-medium hover:scale-105 transition-transform ${
              isDegenMode
                ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                : "bg-gradient-to-r from-purple-500 to-emerald-400 text-white"
            }`}
          >
            <Share2 className="w-3 h-3" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Earnings Potential */}
      <div
        className={`rounded-xl p-3 ${isDegenMode ? "terminal-bg terminal-border" : "glass-morphism border-white/10"}`}
      >
        <h4 className={`font-semibold text-sm mb-2 ${isDegenMode ? "terminal-text" : "text-white"}`}>
          Earning Potential
        </h4>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div>
            <p className={`font-bold text-sm ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>$0</p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Trading Profit</p>
          </div>
          <div>
            <p className={`font-bold text-sm ${isDegenMode ? "text-green-400" : "text-purple-400"}`}>$0</p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Copy Fees</p>
          </div>
          <div>
            <p className={`font-bold text-sm ${isDegenMode ? "text-green-400" : "text-blue-400"}`}>0</p>
            <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Followers</p>
          </div>
        </div>
      </div>
    </div>
  )
}
