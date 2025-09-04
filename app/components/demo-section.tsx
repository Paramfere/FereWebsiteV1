"use client"

import { useState, useEffect, useRef } from "react"
import { Search, LineChart, Zap, PieChart, ArrowRight } from "lucide-react"
import DiscoverTab from "./demo-tabs/discover-tab"
import ResearchTab from "./demo-tabs/research-tab"
import ExecuteTab from "./demo-tabs/execute-tab"
import EarnTab from "./demo-tabs/earn-tab"
import { useDegenMode } from "./degen-mode-provider"
import type JSX from "jsx"

export default function DemoSection() {
  const [activeTab, setActiveTab] = useState("discover")
  const [demoData, setDemoData] = useState({
    discover: { updated: false, data: null },
    research: { updated: false, data: null, token: "SOL", analysis: "" },
    execute: { updated: false, data: null, type: "" },
    earn: { updated: false, data: null, deployed: false, agent: null },
  })
  const [chatHistory, setChatHistory] = useState<{ sender: "user" | "fere"; message: string | JSX.Element }[]>([])
  const [currentStep, setCurrentStep] = useState(0) // 0: initial, 1: discover, 2: research, 3: execute, 4: earn
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const { isDegenMode } = useDegenMode()

  const tabs = [
    { id: "discover", label: "Discover", icon: Search },
    { id: "research", label: "Research", icon: LineChart },
    { id: "execute", label: "Execute", icon: Zap },
    { id: "earn", label: "Earn", icon: PieChart },
  ]

  const conversationSteps = [
    {
      suggestions: ["Show me trending tokens", "Find hidden gems", "What's hot in the market?"],
      fereResponse: (
        <>
          <p>Our AI identifies the following tokens as currently trending with high social mentions:</p>
          <ul className="list-disc list-inside ml-2 mt-2 space-y-1">
            <li>
              <span className="font-semibold text-emerald-400">PEPE:</span> +15.8% 24H change, 890K mentions.
            </li>
            <li>
              <span className="font-semibold text-emerald-400">WIF:</span> +8.5% 24H change, 456K mentions.
            </li>
            <li>
              <span className="font-semibold text-emerald-400">BONK:</span> +12.3% 24H change, 234K mentions.
            </li>
          </ul>
          <p className="mt-3">Would you like a deep dive on any of these, or perhaps explore social intelligence?</p>
        </>
      ),
      action: () => {
        setActiveTab("discover")
        setDemoData((prev) => ({
          ...prev,
          discover: { updated: true, data: "trending" },
        }))
      },
    },
    {
      suggestions: ["Analyze SOL for me", "Research PEPE's potential", "Tell me about WIF's market sentiment"],
      fereResponse: (token: string) => (
        <>
          <p>
            I've performed a deep, AI-powered analysis for{" "}
            <span className="font-semibold text-emerald-400">{token}</span>.
          </p>
          <ul className="list-disc list-inside ml-2 mt-2 space-y-1">
            <li>
              <span className="font-semibold">Current Price:</span>{" "}
              {token === "SOL" ? "$172.45" : token === "PEPE" ? "$0.000014" : "$2.34"}
            </li>
            <li>
              <span className="font-semibold">AI Confidence:</span> 94% bullish momentum.
            </li>
            <li>
              <span className="font-semibold">Key Drivers:</span> Institutional accumulation and positive social
              sentiment.
            </li>
          </ul>
          <p className="mt-3">Ready to set an alert or execute a trade for {token}?</p>
        </>
      ),
      action: (message: string) => {
        const token = message.toLowerCase().includes("pepe")
          ? "PEPE"
          : message.toLowerCase().includes("wif")
            ? "WIF"
            : "SOL"
        setActiveTab("research")
        setDemoData((prev) => ({
          ...prev,
          research: {
            updated: true,
            data: token,
            token,
            analysis: `Strong bullish momentum detected for ${token}. AI analysis shows 94% confidence in upward trend with institutional accumulation patterns and positive social sentiment indicators.`,
          },
        }))
      },
    },
    {
      suggestions: [
        "Set a price alert for SOL at $180",
        "Execute a quick buy for PEPE",
        "Automate SOL analysis reports",
        "Set a stop loss for WIF",
      ],
      fereResponse: (type: string, token: string) => {
        if (type === "alert") {
          return (
            <>
              <p>
                Price alert for <span className="font-semibold text-emerald-400">{token}</span> at $180 has been
                successfully configured.
              </p>
              <p className="mt-3">Now that you're set up, would you like to deploy an autonomous trading agent?</p>
            </>
          )
        } else if (type === "execute") {
          return (
            <>
              <p>
                Executing a quick buy for <span className="font-semibold text-emerald-400">{token}</span> now.
              </p>
              <p className="mt-3">Now that you're set up, would you like to deploy an autonomous trading agent?</p>
            </>
          )
        } else {
          return (
            <>
              <p>
                Automated analysis for <span className="font-semibold text-emerald-400">{token}</span> has been
                scheduled.
              </p>
              <p className="mt-3">Now that you're set up, would you like to deploy an autonomous trading agent?</p>
            </>
          )
        }
      },
      action: (message: string) => {
        const type = message.toLowerCase().includes("alert")
          ? "alert"
          : message.toLowerCase().includes("buy") || message.toLowerCase().includes("execute")
            ? "execute"
            : "schedule"
        const token = message.toLowerCase().includes("pepe")
          ? "PEPE"
          : message.toLowerCase().includes("sol")
            ? "SOL"
            : "WIF"
        setDemoData((prev) => ({
          ...prev,
          execute: { updated: true, data: token, type },
        }))
        setActiveTab("execute")
      },
    },
    {
      suggestions: [
        "Deploy Alpha Hunter bot",
        "Show me earning agents",
        "Start passive income with Fere",
        "How can I monetize my alpha?",
      ],
      fereResponse: (
        <>
          <p>
            Excellent choice! Your autonomous trading agent,{" "}
            <span className="font-semibold text-emerald-400">Alpha Hunter Pro</span>, is now being deployed.
          </p>
          <ul className="list-disc list-inside ml-2 mt-2 space-y-1">
            <li>
              <span className="font-semibold">Expected ROI:</span> +150%
            </li>
            <li>
              <span className="font-semibold">Risk Level:</span> High
            </li>
          </ul>
          <p className="mt-3">Explore your earning dashboard or reset the demo to start over.</p>
        </>
      ),
      action: () => {
        setActiveTab("earn")
        setDemoData((prev) => ({
          ...prev,
          earn: {
            updated: true,
            data: "deployed",
            deployed: true,
            agent: {
              name: "Alpha Hunter Pro",
              roi: "150%",
              risk: "High",
            },
          },
        }))
      },
    },
    {
      suggestions: ["Reset demo", "Explore more features", "Tell me about Fere rewards"],
      fereResponse: (
        <>
          <p>You've successfully completed the guided demo!</p>
          <p className="mt-3">
            Feel free to explore other features like our rewards program or reset the demo to start over.
          </p>
        </>
      ),
      action: () => {
        // This step is the end, can offer to reset or just stay
      },
    },
  ]

  const handleChatMessage = (message: string) => {
    const lowerMessage = message.toLowerCase()
    const currentConversation = conversationSteps[currentStep]

    setChatHistory((prev) => [...prev, { sender: "user", message }])

    // Simulate AI response and action
    setTimeout(() => {
      let fereResponseContent: string | JSX.Element = ""
      let nextStep = currentStep

      if (
        currentStep === 0 &&
        (lowerMessage.includes("trending") ||
          lowerMessage.includes("discover") ||
          lowerMessage.includes("gems") ||
          lowerMessage.includes("hot"))
      ) {
        fereResponseContent = currentConversation.fereResponse
        currentConversation.action()
        nextStep = 1
      } else if (
        currentStep === 1 &&
        (lowerMessage.includes("analyze") ||
          lowerMessage.includes("research") ||
          lowerMessage.includes("plan") ||
          lowerMessage.includes("sentiment") ||
          lowerMessage.includes("potential") ||
          lowerMessage.includes("deep dive"))
      ) {
        const token = lowerMessage.includes("pepe") ? "PEPE" : lowerMessage.includes("wif") ? "WIF" : "SOL"
        fereResponseContent = currentConversation.fereResponse(token)
        currentConversation.action(message)
        nextStep = 2
      } else if (
        currentStep === 2 &&
        (lowerMessage.includes("buy") ||
          lowerMessage.includes("execute") ||
          lowerMessage.includes("alert") ||
          lowerMessage.includes("automate") ||
          lowerMessage.includes("stop loss") ||
          lowerMessage.includes("trade"))
      ) {
        const type = lowerMessage.includes("alert")
          ? "alert"
          : lowerMessage.includes("buy") || lowerMessage.includes("execute") || lowerMessage.includes("trade")
            ? "execute"
            : "schedule"
        const token = lowerMessage.includes("pepe") ? "PEPE" : lowerMessage.includes("sol") ? "SOL" : "WIF"
        fereResponseContent = currentConversation.fereResponse(type, token)
        currentConversation.action(message)
        nextStep = 3
      } else if (
        currentStep === 3 &&
        (lowerMessage.includes("deploy") ||
          lowerMessage.includes("bot") ||
          lowerMessage.includes("earn") ||
          lowerMessage.includes("passive") ||
          lowerMessage.includes("monetize") ||
          lowerMessage.includes("agents"))
      ) {
        fereResponseContent = currentConversation.fereResponse
        currentConversation.action()
        nextStep = 4 // End of guided flow, or loop back/reset
      } else if (lowerMessage.includes("reset demo")) {
        setChatHistory([])
        setCurrentStep(0)
        setActiveTab("discover")
        setDemoData({
          discover: { updated: false, data: null },
          research: { updated: false, data: null, token: "SOL", analysis: "" },
          execute: { updated: false, data: null, type: "" },
          earn: { updated: false, data: null, deployed: false, agent: null },
        })
        fereResponseContent = "Demo has been reset. How can I help you now?"
        nextStep = 0
      } else {
        fereResponseContent = "I'm sorry, I didn't understand that. Please try one of the suggestions."
      }

      setChatHistory((prev) => [...prev, { sender: "fere", message: fereResponseContent }])
      setCurrentStep(nextStep)
    }, 800) // Simulate AI processing time
  }

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [chatHistory])

  const currentSuggestions = conversationSteps[currentStep]?.suggestions || []

  const renderTabContent = () => {
    switch (activeTab) {
      case "discover":
        return <DiscoverTab data={demoData.discover} />
      case "research":
        return <ResearchTab data={demoData.research} />
      case "execute":
        return <ExecuteTab data={demoData.execute} />
      case "earn":
        return <EarnTab data={demoData.earn} />
      default:
        return null
    }
  }

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-white"
          >
            See <span className="bg-gradient-to-r from-green-400 to-white bg-clip-text text-transparent">Fere in Action</span>
          </h2>
          <p className={`text-lg ${isDegenMode ? "terminal-text opacity-80 font-mono" : "text-white/80"}`}>
            Experience the power of AI-driven crypto intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enhanced Chat Interface */}
          <div
            className={`rounded-2xl p-6 shadow-xl flex flex-col ${
              isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
            }`}
          >
            <div className="flex items-center space-x-2.5 mb-5">
              <div
                className={`w-2.5 h-2.5 rounded-full animate-pulse ${isDegenMode ? "bg-green-400" : "bg-emerald-400"}`}
              />
              <span className={`font-semibold text-lg ${isDegenMode ? "terminal-text" : "text-emerald-400"}`}>
                Ask Fere AI
              </span>
            </div>

            {/* Chat History Display */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto pr-2 mb-5 space-y-3 custom-scrollbar h-[280px] min-h-[280px] max-h-[280px]"
            >
              {chatHistory.map((chat, index) => (
                <div key={index} className={`flex ${chat.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      chat.sender === "user"
                        ? isDegenMode
                          ? "bg-green-600/30 text-green-100"
                          : "bg-emerald-600 text-white"
                        : isDegenMode
                          ? "bg-gray-800/50 terminal-text"
                          : "bg-gray-700 text-gray-200"
                    }`}
                  >
                    {chat.message}
                  </div>
                </div>
              ))}
              {chatHistory.length === 0 && (
                <div className={`text-center py-6 ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
                  Start by asking Fere AI a question!
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="space-y-2.5 mb-5">
              {currentSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleChatMessage(suggestion)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-300 border focus-ring ${
                    isDegenMode
                      ? "terminal-bg terminal-border terminal-text hover:bg-green-500/10"
                      : "glass-morphism border-gray-600/50 hover:bg-white/10 text-gray-300 hover:text-white"
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Input Field */}
            <div className="flex items-center space-x-2.5">
              <input
                type="text"
                placeholder="Ask about crypto, markets, or strategies..."
                className={`flex-1 px-4 py-2.5 rounded-lg text-sm focus:outline-none focus-ring transition-all ${
                  isDegenMode
                    ? "terminal-bg terminal-border terminal-text placeholder-green-300/70"
                    : "bg-gray-800/50 border border-gray-600/50 text-white placeholder-gray-400 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                }`}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleChatMessage(e.currentTarget.value)
                    e.currentTarget.value = ""
                  }
                }}
              />
              <button
                className={`p-2.5 rounded-lg transition-all duration-300 shadow-md hover-lift ${
                  isDegenMode
                    ? "terminal-border terminal-text bg-black hover:bg-green-500/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.2)]"
                    : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black hover:shadow-emerald-500/20"
                }`}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Enhanced Demo Interface */}
          <div
            className={`lg:col-span-2 rounded-2xl overflow-hidden shadow-xl ${
              isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong"
            }`}
          >
            {/* Refined Tab Navigation */}
            <div
              className={`flex border-b ${
                isDegenMode ? "terminal-border bg-black/50" : "border-gray-700/50 bg-gray-900/50"
              }`}
            >
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center space-x-2 py-4 transition-all duration-300 text-sm font-medium ${
                      activeTab === tab.id
                        ? isDegenMode
                          ? "text-green-400 bg-green-500/10 border-b-2 border-green-400"
                          : "text-emerald-400 bg-gradient-to-b from-emerald-500/10 to-transparent border-b-2 border-emerald-400"
                        : isDegenMode
                          ? "text-gray-400 hover:text-green-300 hover:bg-green-500/5"
                          : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Tab Content */}
            <div className="min-h-[450px]">{renderTabContent()}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
