"use client"

import { useAgent } from "@/lib/agent-context"
import { Bot, BotOff, Brain, Loader2 } from "lucide-react"

export function AgentStatusIndicator() {
  const { state, setGlobalEnabled } = useAgent()
  const { globalEnabled, isProcessing, currentThinking, pendingActions } = state

  return (
    <div className="relative">
      <button
        onClick={() => setGlobalEnabled(!globalEnabled)}
        className={`flex items-center gap-1.5 px-2 py-0.5 rounded transition-colors ${
          globalEnabled
            ? isProcessing
              ? "bg-agent-primary/20 text-agent-primary"
              : "bg-success/20 text-success hover:bg-success/30"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        }`}
        title={globalEnabled ? "Agent OS Active" : "Agent OS Disabled"}
      >
        {isProcessing ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : globalEnabled ? (
          <Bot className="w-3.5 h-3.5" />
        ) : (
          <BotOff className="w-3.5 h-3.5" />
        )}
        <span className="text-xs font-medium">{isProcessing ? "Thinking..." : globalEnabled ? "Agent" : "Off"}</span>
        {pendingActions.length > 0 && (
          <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-warning text-warning-foreground rounded-full">
            {pendingActions.length}
          </span>
        )}
      </button>

      {/* Thinking tooltip */}
      {currentThinking && (
        <div className="absolute top-full right-0 mt-2 w-64 p-3 bg-popover border border-border rounded-lg shadow-xl z-50">
          <div className="flex items-center gap-2 text-agent-primary text-xs mb-2">
            <Brain className="w-3 h-3" />
            <span>Agent Reasoning</span>
          </div>
          <p className="text-xs text-popover-foreground leading-relaxed">{currentThinking}</p>
        </div>
      )}
    </div>
  )
}
