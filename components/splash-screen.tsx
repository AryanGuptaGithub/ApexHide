"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function SplashScreen() {
  const [progress, setProgress] = useState(0)
  const [matrixText, setMatrixText] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%"
    let interval: NodeJS.Timeout

    // Matrix text effect
    const matrixInterval = setInterval(() => {
      const randomText = Array(8)
        .fill(0)
        .map(() => characters.charAt(Math.floor(Math.random() * characters.length)))
        .join("")
      setMatrixText(randomText)
    }, 50)

    // Progress bar animation
    interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          clearInterval(matrixInterval)
          setTimeout(() => setIsComplete(true), 500)
          return 100
        }
        return prev + 1
      })
    }, 30)

    return () => {
      clearInterval(interval)
      clearInterval(matrixInterval)
    }
  }, [])

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 transition-opacity duration-500",
        isComplete ? "opacity-0 pointer-events-none" : "opacity-100",
      )}
    >
      <div className="mb-8">
        <h1 className="font-serif text-6xl md:text-7xl font-bold text-white tracking-wider">APEX HIDE</h1>
        <p className="text-accent text-center text-lg font-light tracking-[0.15em] mt-2">The Leather Leader</p>
      </div>

      {/* Matrix-style loading text */}
      <div className="font-mono text-white/60 mb-8 h-6">{`INITIALIZING: ${matrixText}`}</div>

      {/* Progress bar container */}
      <div className="w-64 h-1 bg-slate-700 rounded-full overflow-hidden mb-4">
        <div className="h-full bg-accent transition-all duration-100 ease-out" style={{ width: `${progress}%` }} />
      </div>

      {/* Progress percentage */}
      <div className="mt-2 font-mono text-sm text-white/70">{`${progress}%`}</div>

      {/* Launching Soon Text */}
      <p className="text-white/40 text-sm mt-12 tracking-wider">LAUNCHING SOON</p>
    </div>
  )
}
