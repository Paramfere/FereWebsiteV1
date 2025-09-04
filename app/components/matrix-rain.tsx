"use client"

import { useEffect, useRef } from "react"
import { useDegenMode } from "./degen-mode-provider"

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { isDegenMode } = useDegenMode()

  useEffect(() => {
    if (!isDegenMode || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?"
    const charArray = chars.split("")
    const fontSize = 12 // Smaller font size for compactness
    const columns = canvas.width / fontSize

    const drops: number[] = []
    for (let i = 0; i < columns; i++) {
      drops[i] = 1
    }

    function draw() {
      if (!ctx || !canvas) return

      ctx.fillStyle = "rgba(0, 0, 0, 0.08)" // More subtle fade
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "#00ff41" // Neon green
      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.98) {
          // Slightly less frequent reset
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 60) // Slower animation for subtlety

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener("resize", handleResize)
    }
  }, [isDegenMode])

  if (!isDegenMode) return null

  return <canvas ref={canvasRef} className="matrix-rain" style={{ display: isDegenMode ? "block" : "none" }} />
}
