"use client"

import { useAgent } from "@/lib/agent-context"
import { AlertTriangle, Check, X, Bot } from "lucide-react"

export function ApprovalModal() {
  const { state, approveAction, rejectAction } = useAgent()
  const { pendingActions } = state

  if (pendingActions.length === 0) return null

  const action = pendingActions[0]

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-card rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-warning to-warning/80 text-warning-foreground">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-background/20 rounded-lg">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">Agent Action Requires Approval</h3>
              <p className="text-sm opacity-80">{action.app}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-agent-primary/10 rounded-lg">
              <Bot className="w-4 h-4 text-agent-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-card-foreground">{action.action}</p>
              {action.reasoning && (
                <p className="mt-2 text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                  <span className="font-medium">Reasoning:</span> {action.reasoning}
                </p>
              )}
            </div>
          </div>

          <div className="text-xs text-muted-foreground">Requested at {action.timestamp.toLocaleTimeString()}</div>
        </div>

        {/* Actions */}
        <div className="px-6 py-4 bg-muted flex gap-3">
          <button
            onClick={() => rejectAction(action.id)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-border rounded-lg text-foreground hover:bg-accent transition-colors"
          >
            <X className="w-4 h-4" />
            Deny
          </button>
          <button
            onClick={() => approveAction(action.id)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-success text-success-foreground rounded-lg hover:bg-success/90 transition-colors"
          >
            <Check className="w-4 h-4" />
            Approve
          </button>
        </div>
      </div>
    </div>
  )
}
