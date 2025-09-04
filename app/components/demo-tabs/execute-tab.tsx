"use client"

import { CheckCircle, Clock, Zap, Target, Bell, Calendar } from "lucide-react"
import { useDegenMode } from "../degen-mode-provider"

interface ExecuteTabProps {
  data: { updated: boolean; data: string | null; type: string }
}

export default function ExecuteTab({ data }: ExecuteTabProps) {
  const { isDegenMode } = useDegenMode()

  if (!data.updated) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center mb-3 mx-auto ${
              isDegenMode
                ? "bg-green-500/20 border border-green-500/30"
                : "bg-gradient-to-br from-blue-500/20 to-purple-400/20"
            }`}
          >
            <Zap className={`w-7 h-7 ${isDegenMode ? "text-green-400" : "text-blue-400"}`} />
          </div>
          <h3 className={`text-lg font-semibold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Execution Center
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Ask Fere AI to execute trades or set smart alerts.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className={`text-xl font-bold mb-1.5 ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Execution Center
          </h3>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            Automated trading and alert management
          </p>
        </div>
        <div
          className={`flex items-center space-x-1.5 rounded-full px-3 py-1.5 ${
            isDegenMode ? "terminal-bg terminal-border" : "bg-blue-500/20 border border-blue-500/30"
          }`}
        >
          <Zap className={`w-3.5 h-3.5 ${isDegenMode ? "text-green-400" : "text-blue-400"}`} />
          <span className={`text-xs font-medium ${isDegenMode ? "terminal-text" : "text-blue-400"}`}>Active</span>
        </div>
      </div>

      {/* Execution Result */}
      {data.updated && (
        <div
          className={`rounded-xl p-5 mb-6 ${
            isDegenMode
              ? "terminal-bg terminal-border"
              : `bg-gradient-to-br ${
                  data.type === "alert"
                    ? "from-emerald-500/10 to-emerald-600/10 border-emerald-500/20"
                    : "from-blue-500/10 to-blue-600/10 border-blue-500/20"
                }`
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <CheckCircle
              className={`w-5 h-5 ${isDegenMode ? "text-green-400" : data.type === "alert" ? "text-emerald-400" : "text-blue-400"}`}
            />
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
              {data.type === "alert" ? "Alert Configured" : "Schedule Activated"}
            </h4>
          </div>
          <div className={`rounded-lg p-3 mb-3 ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className={`mb-0.5 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Token</p>
                <p className={`font-medium ${isDegenMode ? "terminal-text" : "text-white"}`}>{data.data}</p>
              </div>
              <div>
                <p className={`mb-0.5 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Status</p>
                <p className={`font-medium ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>Active</p>
              </div>
              <div>
                <p className={`mb-0.5 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Type</p>
                <p className={`font-medium ${isDegenMode ? "terminal-text" : "text-white"}`}>
                  {data.type === "alert" ? "Price Alert" : "Automated Analysis"}
                </p>
              </div>
              <div>
                <p className={`mb-0.5 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Created</p>
                <p className={`font-medium ${isDegenMode ? "terminal-text" : "text-white"}`}>Just now</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Clock className={`w-4 h-4 ${isDegenMode ? "text-green-300 opacity-70" : "text-gray-400"}`} />
            <span className={`${isDegenMode ? "terminal-text opacity-80" : "text-gray-300"}`}>
              {data.type === "alert"
                ? "You'll receive notifications when conditions are met"
                : "Automated reports will be delivered as scheduled"}
            </span>
          </div>
        </div>
      )}

      {/* Trading Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          className={`rounded-xl p-5 hover-lift group ${
            isDegenMode
              ? "terminal-bg terminal-border hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
              : "bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border border-emerald-500/20 hover:from-emerald-500/15 hover:to-emerald-600/15"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                isDegenMode
                  ? "bg-green-500/20 group-hover:bg-green-500/30"
                  : "bg-emerald-500/20 group-hover:bg-emerald-500/30"
              }`}
            >
              <Zap className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-emerald-400"}`} />
            </div>
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
              Instant Execute
            </h4>
          </div>
          <p className={`text-sm mb-3 ${isDegenMode ? "text-green-300 opacity-70" : "text-emerald-100"}`}>
            Execute market orders with lightning speed
          </p>
          <button
            className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDegenMode
                ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                : "bg-emerald-500 hover:bg-emerald-600 text-white"
            }`}
          >
            Quick Buy/Sell
          </button>
        </div>

        <div
          className={`rounded-xl p-5 hover-lift group ${
            isDegenMode
              ? "terminal-bg terminal-border hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
              : "bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 hover:from-blue-500/15 hover:to-blue-600/15"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                isDegenMode
                  ? "bg-green-500/20 group-hover:bg-green-500/30"
                  : "bg-blue-500/20 group-hover:bg-blue-500/30"
              }`}
            >
              <Target className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-blue-400"}`} />
            </div>
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>Limit Orders</h4>
          </div>
          <p className={`text-sm mb-3 ${isDegenMode ? "text-green-300 opacity-70" : "text-blue-100"}`}>
            Set precise entry and exit points
          </p>
          <button
            className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDegenMode
                ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
          >
            Set Limits
          </button>
        </div>

        <div
          className={`rounded-xl p-5 hover-lift group ${
            isDegenMode
              ? "terminal-bg terminal-border hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
              : "bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 hover:from-purple-500/15 hover:to-purple-600/15"
          }`}
        >
          <div className="flex items-center space-x-2.5 mb-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                isDegenMode
                  ? "bg-green-500/20 group-hover:bg-green-500/30"
                  : "bg-purple-500/20 group-hover:bg-purple-500/30"
              }`}
            >
              <Bell className={`w-5 h-5 ${isDegenMode ? "text-green-400" : "text-purple-400"}`} />
            </div>
            <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>Smart Alerts</h4>
          </div>
          <p className={`text-sm mb-3 ${isDegenMode ? "text-green-300 opacity-70" : "text-purple-100"}`}>
            AI-powered price and volume alerts
          </p>
          <button
            className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isDegenMode
                ? "terminal-border terminal-text bg-black hover:bg-green-500/10"
                : "bg-purple-500 hover:bg-purple-600 text-white"
            }`}
          >
            Create Alert
          </button>
        </div>
      </div>

      {/* Active Orders */}
      <div
        className={`rounded-xl p-5 ${isDegenMode ? "terminal-bg terminal-border" : "glass-morphism border-white/10"}`}
      >
        <div className="flex items-center justify-between mb-5">
          <h4 className={`font-semibold text-base ${isDegenMode ? "terminal-text" : "text-white"}`}>
            Active Orders & Alerts
          </h4>
          <span className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>2 active</span>
        </div>

        <div className="space-y-3">
          <div
            className={`flex items-center justify-between p-3 rounded-lg ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}
          >
            <div className="flex items-center space-x-2.5">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center ${
                  isDegenMode ? "bg-green-500/20" : "bg-gradient-to-br from-emerald-500 to-emerald-600"
                }`}
              >
                <Bell className={`w-4 h-4 ${isDegenMode ? "text-green-400" : "text-white"}`} />
              </div>
              <div>
                <p className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>SOL Price Alert</p>
                <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                  Trigger: $189.70
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-medium ${isDegenMode ? "text-green-400" : "text-emerald-400"}`}>Active</p>
              <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>2 min ago</p>
            </div>
          </div>

          <div
            className={`flex items-center justify-between p-3 rounded-lg ${isDegenMode ? "bg-black/50" : "bg-black/20"}`}
          >
            <div className="flex items-center space-x-2.5">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center ${
                  isDegenMode ? "bg-green-500/20" : "bg-gradient-to-br from-blue-500 to-blue-600"
                }`}
              >
                <Calendar className={`w-4 h-4 ${isDegenMode ? "text-green-400" : "text-white"}`} />
              </div>
              <div>
                <p className={`font-medium text-sm ${isDegenMode ? "terminal-text" : "text-white"}`}>
                  Automated Analysis
                </p>
                <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                  Schedule: Every 2 hours
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-sm font-medium ${isDegenMode ? "text-green-400" : "text-blue-400"}`}>Running</p>
              <p className={`text-xs ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>Next: 1h 23m</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
