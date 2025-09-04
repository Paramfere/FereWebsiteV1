import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { DegenModeProvider } from "./components/degen-mode-provider"
import MatrixRain from "./components/matrix-rain"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Fere AI - AI-Powered Crypto Trading",
  description:
    "Deploy intelligent agents that analyze markets 24/7, execute optimal strategies, and adapt to changing conditions in real-time.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <DegenModeProvider>
            <MatrixRain /> {/* Matrix rain background */}
            {children}
          </DegenModeProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
