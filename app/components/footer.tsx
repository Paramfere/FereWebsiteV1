"use client"

import { useDegenMode } from "./degen-mode-provider"

export default function Footer() {
  const { isDegenMode } = useDegenMode()

  return (
    <footer
      className={`py-10 ${isDegenMode ? "terminal-bg terminal-border border-t" : "bg-black border-t border-gray-800"}`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <img src="/fere-logo-white.png" alt="FERE AI" className="h-7 w-auto mb-3 md:mb-0" />

          <div className="flex items-center space-x-5">
            <a
              href="/terms"
              className={`text-sm transition-colors ${
                isDegenMode ? "terminal-text hover:text-green-300" : "text-gray-400 hover:text-white"
              }`}
            >
              Terms
            </a>
            <a
              href="/privacy"
              className={`text-sm transition-colors ${
                isDegenMode ? "terminal-text hover:text-green-300" : "text-gray-400 hover:text-white"
              }`}
            >
              Privacy
            </a>
            <a
              href="https://twitter.com/fereai"
              className={`text-sm transition-colors ${
                isDegenMode ? "terminal-text hover:text-green-300" : "text-gray-400 hover:text-white"
              }`}
            >
              Twitter
            </a>
          </div>
        </div>

        <div className={`border-t ${isDegenMode ? "terminal-border" : "border-gray-800"} mt-6 pt-6 text-center`}>
          <p className={`text-sm ${isDegenMode ? "terminal-text opacity-80" : "text-gray-400"}`}>
            © 2024 Fere AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
