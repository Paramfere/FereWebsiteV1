"use client"

import { useState, useEffect } from "react"
import { useDegenMode } from "./degen-mode-provider"

interface TypewriterEffectProps {
  words: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseTime?: number
}

export default function TypewriterEffect({
  words,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 3000, // Increased pause time significantly
}: TypewriterEffectProps) {
  const [currentText, setCurrentText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const { isDegenMode } = useDegenMode()

  useEffect(() => {
    let timer: NodeJS.Timeout

    const handleTyping = () => {
      const currentWord = words[wordIndex]
      if (isDeleting) {
        setCurrentText(currentWord.substring(0, currentText.length - 1))
        if (currentText.length === 0) {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
        }
      } else {
        setCurrentText(currentWord.substring(0, currentText.length + 1))
        if (currentText.length === currentWord.length) {
          setIsDeleting(true)
          timer = setTimeout(() => {}, pauseTime) // Pause before deleting
        }
      }
    }

    const speed = isDeleting ? deletingSpeed : typingSpeed
    timer = setTimeout(handleTyping, speed)

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime])

  return (
    <span className={`${isDegenMode ? "terminal-text font-mono" : "text-white font-medium"} text-sm`}>
      {currentText}
      <span
        className={`animate-pulse inline-block w-1 h-3.5 ml-1 ${isDegenMode ? "bg-green-400" : "bg-emerald-400"}`}
      ></span>
    </span>
  )
}
