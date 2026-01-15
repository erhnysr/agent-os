"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type AgentMode = "script" | "agent"

export interface AgentAction {
  id: string
  app: string
  action: string
  reasoning?: string
  status: "pending" | "approved" | "rejected" | "completed"
  timestamp: Date
  requiresApproval: boolean
}

export interface AgentState {
  // Global agent settings
  globalEnabled: boolean

  // Per-app settings
  terminalMode: AgentMode
  calendarAssistantEnabled: boolean
  dockerAutonomyLevel: number // 0-100
  notesAiEnabled: boolean

  // Action queue for approval workflow
  pendingActions: AgentAction[]
  actionHistory: AgentAction[]

  // Agent thinking/reasoning display
  currentThinking: string | null
  isProcessing: boolean
}

interface AgentContextType {
  state: AgentState

  // Global controls
  setGlobalEnabled: (enabled: boolean) => void

  // Terminal controls
  setTerminalMode: (mode: AgentMode) => void

  // Calendar controls
  setCalendarAssistantEnabled: (enabled: boolean) => void

  // Docker controls
  setDockerAutonomyLevel: (level: number) => void

  // Notes controls
  setNotesAiEnabled: (enabled: boolean) => void

  // Action management
  addPendingAction: (action: Omit<AgentAction, "id" | "timestamp" | "status">) => string
  approveAction: (actionId: string) => void
  rejectAction: (actionId: string) => void
  completeAction: (actionId: string) => void

  // Thinking state
  setCurrentThinking: (thinking: string | null) => void
  setIsProcessing: (processing: boolean) => void
}

const defaultState: AgentState = {
  globalEnabled: true,
  terminalMode: "script",
  calendarAssistantEnabled: true,
  dockerAutonomyLevel: 50,
  notesAiEnabled: true,
  pendingActions: [],
  actionHistory: [],
  currentThinking: null,
  isProcessing: false,
}

const AgentContext = createContext<AgentContextType | null>(null)

export function AgentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AgentState>(defaultState)

  const setGlobalEnabled = useCallback((enabled: boolean) => {
    setState((prev) => ({ ...prev, globalEnabled: enabled }))
  }, [])

  const setTerminalMode = useCallback((mode: AgentMode) => {
    setState((prev) => ({ ...prev, terminalMode: mode }))
  }, [])

  const setCalendarAssistantEnabled = useCallback((enabled: boolean) => {
    setState((prev) => ({ ...prev, calendarAssistantEnabled: enabled }))
  }, [])

  const setDockerAutonomyLevel = useCallback((level: number) => {
    setState((prev) => ({ ...prev, dockerAutonomyLevel: Math.max(0, Math.min(100, level)) }))
  }, [])

  const setNotesAiEnabled = useCallback((enabled: boolean) => {
    setState((prev) => ({ ...prev, notesAiEnabled: enabled }))
  }, [])

  const addPendingAction = useCallback((action: Omit<AgentAction, "id" | "timestamp" | "status">) => {
    const id = crypto.randomUUID()
    const newAction: AgentAction = {
      ...action,
      id,
      timestamp: new Date(),
      status: action.requiresApproval ? "pending" : "completed",
    }

    setState((prev) => ({
      ...prev,
      pendingActions: action.requiresApproval ? [...prev.pendingActions, newAction] : prev.pendingActions,
      actionHistory: !action.requiresApproval ? [...prev.actionHistory, newAction] : prev.actionHistory,
    }))

    return id
  }, [])

  const approveAction = useCallback((actionId: string) => {
    setState((prev) => {
      const action = prev.pendingActions.find((a) => a.id === actionId)
      if (!action) return prev

      return {
        ...prev,
        pendingActions: prev.pendingActions.filter((a) => a.id !== actionId),
        actionHistory: [...prev.actionHistory, { ...action, status: "approved" }],
      }
    })
  }, [])

  const rejectAction = useCallback((actionId: string) => {
    setState((prev) => {
      const action = prev.pendingActions.find((a) => a.id === actionId)
      if (!action) return prev

      return {
        ...prev,
        pendingActions: prev.pendingActions.filter((a) => a.id !== actionId),
        actionHistory: [...prev.actionHistory, { ...action, status: "rejected" }],
      }
    })
  }, [])

  const completeAction = useCallback((actionId: string) => {
    setState((prev) => ({
      ...prev,
      actionHistory: prev.actionHistory.map((a) => (a.id === actionId ? { ...a, status: "completed" } : a)),
    }))
  }, [])

  const setCurrentThinking = useCallback((thinking: string | null) => {
    setState((prev) => ({ ...prev, currentThinking: thinking }))
  }, [])

  const setIsProcessing = useCallback((processing: boolean) => {
    setState((prev) => ({ ...prev, isProcessing: processing }))
  }, [])

  return (
    <AgentContext.Provider
      value={{
        state,
        setGlobalEnabled,
        setTerminalMode,
        setCalendarAssistantEnabled,
        setDockerAutonomyLevel,
        setNotesAiEnabled,
        addPendingAction,
        approveAction,
        rejectAction,
        completeAction,
        setCurrentThinking,
        setIsProcessing,
      }}
    >
      {children}
    </AgentContext.Provider>
  )
}

export function useAgent() {
  const context = useContext(AgentContext)
  if (!context) {
    throw new Error("useAgent must be used within an AgentProvider")
  }
  return context
}
