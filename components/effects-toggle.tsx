"use client"

import { useEffect, useState } from "react"
import { Eye, EyeOff } from "lucide-react"

export function EffectsToggle() {
  const [effectsOff, setEffectsOff] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem("neon-effects") === "off"
    setEffectsOff(saved)
    document.documentElement.classList.toggle("effects-off", saved)
  }, [])

  const toggleEffects = () => {
    const next = !effectsOff
    setEffectsOff(next)
    window.localStorage.setItem("neon-effects", next ? "off" : "on")
    document.documentElement.classList.toggle("effects-off", next)
    window.dispatchEvent(new CustomEvent("neon-effects-change", { detail: { effectsOff: next } }))
  }

  return (
    <button
      type="button"
      onClick={toggleEffects}
      className="fixed bottom-5 right-5 z-[70] flex h-11 items-center gap-2 rounded-full border border-cyan-300/40 bg-[#07070f]/85 px-4 text-xs font-medium text-foreground shadow-[0_0_22px_rgba(0,240,255,.22)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,240,255,.42)]"
      aria-label={effectsOff ? "Turn neon effects on" : "Turn neon effects off"}
      aria-pressed={effectsOff}
    >
      {effectsOff ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      <span className="hidden sm:inline">{effectsOff ? "Effects on" : "Effects off"}</span>
    </button>
  )
}
