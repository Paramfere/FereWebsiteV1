"use client"

import { useState, useEffect } from "react"
import { Menu, X, Terminal, Sparkles } from "lucide-react"
import { useDegenMode } from "./degen-mode-provider"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isDegenMode, toggleDegenMode } = useDegenMode()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#discover", label: "Discover" },
    { href: "#research", label: "Research" },
    { href: "#execute", label: "Execute" },
    { href: "#earn", label: "Earn" },
    { href: "#rewards", label: "Rewards" },
    { href: "#community", label: "Community" },
  ]

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? isDegenMode
              ? "terminal-bg terminal-border py-2"
              : "glass-morphism-strong py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className={`relative ${isDegenMode ? "terminal-text" : ""}`}>
                <img src="/fere-logo-white.png" alt="FERE AI" className="h-8 w-auto" />
                {isDegenMode && (
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-purple-500 rounded-lg blur opacity-30 animate-pulse"></div>
                )}
              </div>
              {isDegenMode && (
                <span className="terminal-text text-xs font-mono">
                  v2.1.0<span className="terminal-cursor">_</span>
                </span>
              )}
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-0.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 focus-ring ${
                    isDegenMode
                      ? "terminal-text hover:bg-green-500/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.2)]"
                      : "text-white hover:text-green-400 hover:bg-green-900/20"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Side Controls */}
            <div className="flex items-center space-x-3">
              {/* Degen Mode Toggle */}
              <button
                onClick={toggleDegenMode}
                className={`p-2 rounded-lg transition-all duration-300 focus-ring hover-lift ${
                  isDegenMode ? "terminal-bg terminal-border terminal-text" : "glass-morphism hover:bg-green-900/20"
                }`}
                title={isDegenMode ? "Exit Degen Mode" : "Enter Degen Mode"}
              >
                {isDegenMode ? <Terminal className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-green-400" />}
              </button>

              {/* CTA Button */}
              <button
                onClick={() => window.open("/waitlist", "_blank")}
                className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 focus-ring hover-lift ${
                  isDegenMode
                    ? "terminal-border terminal-text bg-black hover:bg-green-500/10 hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
                    : "bg-green-500 text-black hover:bg-green-400 shadow-md hover:shadow-green-500/20"
                }`}
              >
                Connect
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className={`lg:hidden p-1.5 rounded-lg transition-all duration-300 ${
                  isDegenMode ? "terminal-text" : "text-white"
                }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className={`lg:hidden border-t transition-all duration-300 ${
              isDegenMode ? "terminal-bg terminal-border" : "glass-morphism-strong border-white/10"
            }`}
          >
            <div className="px-6 py-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isDegenMode
                      ? "terminal-text hover:bg-green-500/10"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
