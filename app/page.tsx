"use client"

import { useState, useEffect } from "react"
import { MacOSDesktop } from "@/components/macos-desktop"
import { BootScreen } from "@/components/boot-screen"
import { AgentProvider } from "@/lib/agent-context"
import { ApprovalModal } from "@/components/approval-modal"
import { TutorialPopup, TutorialTrigger } from "@/components/tutorial-popup"

export default function Home() {
  const [isBooting, setIsBooting] = useState(true)
  const [showTutorial, setShowTutorial] = useState(false)
  const [hasSeenTutorial, setHasSeenTutorial] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBooting(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isBooting && !hasSeenTutorial) {
      const timer = setTimeout(() => {
        setShowTutorial(true)
        setHasSeenTutorial(true)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isBooting, hasSeenTutorial])

  if (isBooting) {
    return <BootScreen />
  }

  const handleOpenApp = (appName: string) => {
    // This will be handled by the MacOSDesktop component
    const event = new CustomEvent("openApp", { detail: { appName } })
    window.dispatchEvent(event)
  }

  return (
    <AgentProvider>
      <MacOSDesktop />
      <ApprovalModal />
      <TutorialPopup isOpen={showTutorial} onClose={() => setShowTutorial(false)} onOpenApp={handleOpenApp} />
      <TutorialTrigger onClick={() => setShowTutorial(true)} />
    </AgentProvider>
  )
}
