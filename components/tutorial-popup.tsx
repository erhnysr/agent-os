"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  ChevronRight,
  ChevronLeft,
  Terminal,
  Calendar,
  Container,
  StickyNote,
  Sparkles,
  Brain,
  Shield,
  Target,
  Layers,
  Zap,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface TutorialStep {
  id: number
  title: string
  subtitle: string
  description: string
  icon: React.ReactNode
  appIcon: React.ReactNode
  appName: string
  concept: string
  highlights: string[]
  accentColor: string
}

const tutorialSteps: TutorialStep[] = [
  {
    id: 1,
    title: "Agent Architecture",
    subtitle: "Script Mode vs Agent Mode",
    description:
      "The Terminal demonstrates two fundamental approaches to command execution. Script Mode runs commands literally, while Agent Mode interprets your intent with AI reasoning, asking clarifying questions when needed.",
    icon: <Layers className="w-6 h-6" />,
    appIcon: <Terminal className="w-5 h-5" />,
    appName: "Terminal",
    concept: "Architecture",
    highlights: [
      "Toggle between Script and Agent modes",
      "AI shows thinking process before execution",
      "Context-aware command interpretation",
    ],
    accentColor: "from-success to-success/70",
  },
  {
    id: 2,
    title: "Four Pillars of Reliable Agents",
    subtitle: "Intent, Memory, Tools & Feedback",
    description:
      "The Calendar showcases the four essential pillars that make AI agents reliable: Clear Intent understanding, Memory of past interactions, disciplined Tool usage, and continuous Feedback Loops for improvement.",
    icon: <Target className="w-6 h-6" />,
    appIcon: <Calendar className="w-5 h-5" />,
    appName: "Calendar",
    concept: "Four Pillars",
    highlights: [
      "Natural language event creation",
      "Remembers your scheduling patterns",
      "Smart conflict detection and suggestions",
    ],
    accentColor: "from-info to-info/70",
  },
  {
    id: 3,
    title: "Autonomy vs Trust",
    subtitle: "Balancing AI Independence",
    description:
      "Docker Desktop demonstrates how to balance agent autonomy with user trust. Use the autonomy slider to control how independently the agent operates—from requiring approval for every action to full autonomous management.",
    icon: <Shield className="w-6 h-6" />,
    appIcon: <Container className="w-5 h-5" />,
    appName: "Docker",
    concept: "Trust Levels",
    highlights: [
      "Adjustable autonomy slider (0-100%)",
      "Action approval workflow for low trust",
      "Notification-only mode for high trust",
    ],
    accentColor: "from-agent-primary to-agent-primary/70",
  },
  {
    id: 4,
    title: "Practical Patterns",
    subtitle: "Specialized Agent Design",
    description:
      "The Notes app demonstrates why specialized, focused agents outperform generalist ones. The AI categorization feature shows deep expertise in a narrow domain—organizing and tagging notes intelligently.",
    icon: <Zap className="w-6 h-6" />,
    appIcon: <StickyNote className="w-5 h-5" />,
    appName: "Notes",
    concept: "Specialization",
    highlights: [
      "AI-powered note categorization",
      "Smart tag and folder suggestions",
      "Demonstrates narrow but deep expertise",
    ],
    accentColor: "from-warning to-warning/70",
  },
]

interface TutorialPopupProps {
  isOpen: boolean
  onClose: () => void
  onOpenApp?: (appName: string) => void
}

export function TutorialPopup({ isOpen, onClose, onOpenApp }: TutorialPopupProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const step = tutorialSteps[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === tutorialSteps.length - 1

  const handleNext = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep])
    }
    if (!isLastStep) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleStepClick = (index: number) => {
    setCurrentStep(index)
  }

  const handleTryApp = () => {
    if (onOpenApp) {
      onOpenApp(step.appName.toLowerCase())
    }
    onClose()
  }

  const handleFinish = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep])
    }
    onClose()
  }

  // Reset when reopened
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0)
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-[9999]"
            onClick={onClose}
          />

          {/* Popup - Updated to semantic tokens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[10000] w-full max-w-2xl"
          >
            <div className="bg-popover rounded-2xl overflow-hidden shadow-2xl border border-border">
              {/* Header */}
              <div className="relative px-6 pt-6 pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-muted to-secondary border border-border">
                      <Sparkles className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-popover-foreground">Agent OS Tour</h2>
                      <p className="text-sm text-muted-foreground">Learn the key concepts</p>
                    </div>
                  </div>
                  <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors">
                    <X className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>

                {/* Step indicators */}
                <div className="flex items-center gap-2 mt-6">
                  {tutorialSteps.map((s, index) => (
                    <button key={s.id} onClick={() => handleStepClick(index)} className="flex-1 group relative">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          index === currentStep
                            ? `bg-gradient-to-r ${step.accentColor}`
                            : completedSteps.includes(index)
                              ? "bg-muted-foreground/40"
                              : "bg-muted"
                        }`}
                      />
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {s.concept}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="px-6 py-6"
                >
                  {/* Concept badge and icon */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${step.accentColor} shadow-lg text-primary-foreground`}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`px-2 py-0.5 rounded-md text-xs font-medium bg-gradient-to-r ${step.accentColor} text-primary-foreground`}
                          >
                            Step {step.id} of {tutorialSteps.length}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-popover-foreground">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6">{step.description}</p>

                  {/* App reference card */}
                  <div className="bg-muted rounded-xl p-4 border border-border mb-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary">
                        {step.appIcon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-popover-foreground">Try it in {step.appName}</p>
                        <p className="text-xs text-muted-foreground">See this concept in action</p>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {step.highlights.map((highlight, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          <span className="text-sm text-muted-foreground">{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Footer */}
              <div className="px-6 pb-6">
                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    onClick={handlePrevious}
                    disabled={isFirstStep}
                    className="text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={handleTryApp}
                      className="border-border text-foreground hover:bg-muted bg-transparent"
                    >
                      Open {step.appName}
                    </Button>

                    {isLastStep ? (
                      <Button
                        onClick={handleFinish}
                        className={`bg-gradient-to-r ${step.accentColor} text-primary-foreground hover:opacity-90`}
                      >
                        Finish Tour
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNext}
                        className={`bg-gradient-to-r ${step.accentColor} text-primary-foreground hover:opacity-90`}
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// Floating trigger button for the tutorial - Updated to semantic tokens
export function TutorialTrigger({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring", damping: 15 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-24 right-6 z-[100] flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-agent-primary to-agent-primary/70 text-agent-primary-foreground text-sm font-medium shadow-lg shadow-agent-primary/25 hover:shadow-agent-primary/40 transition-shadow"
    >
      <Brain className="w-4 h-4" />
      <span>Take the Tour</span>
    </motion.button>
  )
}
