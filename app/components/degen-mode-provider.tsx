"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface DegenModeContextType {
  isDegenMode: boolean
  toggleDegenMode: () => void
}

const DegenModeContext = createContext<DegenModeContextType | undefined>(undefined)

export function DegenModeProvider({ children }: { children: ReactNode }) {
  const [isDegenMode, setIsDegenMode] = useState(false)

  const toggleDegenMode = () => {
    setIsDegenMode(!isDegenMode)
  }

  useEffect(() => {
    if (isDegenMode) {
      document.documentElement.classList.add("degen-mode")
    } else {
      document.documentElement.classList.remove("degen-mode")
    }
  }, [isDegenMode])

  return <DegenModeContext.Provider value={{ isDegenMode, toggleDegenMode }}>{children}</DegenModeContext.Provider>
}

export function useDegenMode() {
  const context = useContext(DegenModeContext)
  if (context === undefined) {
    throw new Error("useDegenMode must be used within a DegenModeProvider")
  }
  return context
}
