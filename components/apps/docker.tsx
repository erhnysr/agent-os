"use client"

import { useState } from "react"
import {
  Container,
  Play,
  Square,
  Trash2,
  RefreshCw,
  Bot,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Check,
  X,
} from "lucide-react"
import { useAgent } from "@/lib/agent-context"

interface DockerContainer {
  id: string
  name: string
  image: string
  status: "running" | "stopped"
  ports: string
}

interface PendingDockerAction {
  id: string
  containerId: string
  containerName: string
  action: "start" | "stop" | "delete"
  reasoning: string
  risk: "low" | "medium" | "high"
}

export function Docker() {
  const { state, setDockerAutonomyLevel, addPendingAction, setIsProcessing, setCurrentThinking } = useAgent()
  const { dockerAutonomyLevel, globalEnabled } = state

  const [containers, setContainers] = useState<DockerContainer[]>([
    { id: "a1b2c3d4", name: "web-app", image: "nginx:latest", status: "running", ports: "80:80" },
    { id: "e5f6g7h8", name: "database", image: "postgres:15", status: "running", ports: "5432:5432" },
    { id: "i9j0k1l2", name: "redis-cache", image: "redis:alpine", status: "stopped", ports: "6379:6379" },
  ])

  const [pendingActions, setPendingActions] = useState<PendingDockerAction[]>([])
  const [actionLog, setActionLog] = useState<Array<{ action: string; status: string; timestamp: Date }>>([])

  const getAutonomyLabel = (level: number) => {
    if (level < 30) return { label: "Low Autonomy", color: "text-destructive", bg: "bg-destructive/10" }
    if (level < 70) return { label: "Medium Autonomy", color: "text-warning", bg: "bg-warning/10" }
    return { label: "High Autonomy", color: "text-success", bg: "bg-success/10" }
  }

  const autonomyInfo = getAutonomyLabel(dockerAutonomyLevel)

  const getRiskForAction = (
    container: DockerContainer,
    action: "start" | "stop" | "delete",
  ): "low" | "medium" | "high" => {
    if (action === "delete") return "high"
    if (action === "stop" && container.status === "running" && container.name === "database") return "high"
    if (action === "stop" && container.status === "running") return "medium"
    return "low"
  }

  const shouldRequireApproval = (risk: "low" | "medium" | "high"): boolean => {
    if (!globalEnabled) return false
    if (dockerAutonomyLevel >= 70) return false // High autonomy - no approval needed
    if (dockerAutonomyLevel >= 30 && risk === "low") return false // Medium autonomy - only low risk auto-approved
    return true // Low autonomy - everything needs approval
  }

  const handleContainerAction = async (containerId: string, action: "start" | "stop" | "delete") => {
    const container = containers.find((c) => c.id === containerId)
    if (!container) return

    const risk = getRiskForAction(container, action)
    const requiresApproval = shouldRequireApproval(risk)

    const reasoning = generateReasoning(container, action, risk)

    if (requiresApproval) {
      // Add to pending actions for approval
      const pendingAction: PendingDockerAction = {
        id: crypto.randomUUID(),
        containerId,
        containerName: container.name,
        action,
        reasoning,
        risk,
      }
      setPendingActions((prev) => [...prev, pendingAction])

      // Also add to global agent approval queue
      addPendingAction({
        app: "Docker Desktop",
        action: `${action.charAt(0).toUpperCase() + action.slice(1)} container "${container.name}"`,
        reasoning,
        requiresApproval: true,
      })
    } else {
      // Execute immediately
      executeAction(containerId, action)
      setActionLog((prev) => [
        {
          action: `Auto-${action}ed ${container.name}`,
          status: `Autonomy level ${dockerAutonomyLevel}% - ${risk} risk`,
          timestamp: new Date(),
        },
        ...prev,
      ])
    }
  }

  const generateReasoning = (container: DockerContainer, action: string, risk: string): string => {
    const reasons: Record<string, string> = {
      "start-low": `Starting ${container.name} is safe. The container is currently stopped and poses no risk.`,
      "stop-low": `Stopping ${container.name} has minimal impact as it's not a critical service.`,
      "stop-medium": `Stopping ${container.name} may affect connected services. Current status: ${container.status}.`,
      "stop-high": `WARNING: Stopping ${container.name} could cause data loss or service disruption.`,
      "delete-high": `CRITICAL: Deleting ${container.name} is irreversible. All container data will be lost.`,
    }
    return reasons[`${action}-${risk}`] || `Performing ${action} on ${container.name}.`
  }

  const executeAction = (containerId: string, action: "start" | "stop" | "delete") => {
    if (action === "delete") {
      setContainers((prev) => prev.filter((c) => c.id !== containerId))
    } else {
      setContainers((prev) =>
        prev.map((c) => (c.id === containerId ? { ...c, status: action === "start" ? "running" : "stopped" } : c)),
      )
    }
  }

  const approveDockerAction = (actionId: string) => {
    const action = pendingActions.find((a) => a.id === actionId)
    if (action) {
      executeAction(action.containerId, action.action)
      setPendingActions((prev) => prev.filter((a) => a.id !== actionId))
      setActionLog((prev) => [
        {
          action: `Approved: ${action.action} ${action.containerName}`,
          status: "User approved",
          timestamp: new Date(),
        },
        ...prev,
      ])
    }
  }

  const rejectDockerAction = (actionId: string) => {
    const action = pendingActions.find((a) => a.id === actionId)
    if (action) {
      setPendingActions((prev) => prev.filter((a) => a.id !== actionId))
      setActionLog((prev) => [
        {
          action: `Rejected: ${action.action} ${action.containerName}`,
          status: "User denied",
          timestamp: new Date(),
        },
        ...prev,
      ])
    }
  }

  return (
    <div className="h-full bg-card flex flex-col">
      {/* Header with autonomy slider */}
      <div className="border-b border-border">
        <div className="h-14 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Container className="w-6 h-6 text-info" />
            <h2 className="text-lg font-semibold text-card-foreground">Docker Desktop</h2>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        <div className="px-6 py-4 bg-gradient-to-r from-muted to-secondary">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-agent-primary" />
              <span className="font-medium text-foreground">Agent Autonomy Level</span>
            </div>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${autonomyInfo.bg}`}>
              {dockerAutonomyLevel < 30 ? (
                <ShieldCheck className={`w-4 h-4 ${autonomyInfo.color}`} />
              ) : dockerAutonomyLevel < 70 ? (
                <ShieldAlert className={`w-4 h-4 ${autonomyInfo.color}`} />
              ) : (
                <Bot className={`w-4 h-4 ${autonomyInfo.color}`} />
              )}
              <span className={`text-sm font-medium ${autonomyInfo.color}`}>{autonomyInfo.label}</span>
              <span className="text-sm font-bold text-foreground">{dockerAutonomyLevel}%</span>
            </div>
          </div>

          <div className="relative">
            <input
              type="range"
              min="0"
              max="100"
              value={dockerAutonomyLevel}
              onChange={(e) => setDockerAutonomyLevel(Number(e.target.value))}
              disabled={!globalEnabled}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-agent-primary disabled:opacity-50"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Manual (Ask for everything)</span>
              <span>Balanced</span>
              <span>Autonomous (Notify only)</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mt-2">
            {dockerAutonomyLevel < 30 && "Every action requires your approval. Maximum control."}
            {dockerAutonomyLevel >= 30 &&
              dockerAutonomyLevel < 70 &&
              "Routine actions auto-approved. Critical actions need approval."}
            {dockerAutonomyLevel >= 70 && "Agent manages containers freely. You'll be notified of major changes."}
          </p>
        </div>
      </div>

      {/* Pending approval actions */}
      {pendingActions.length > 0 && (
        <div className="px-6 py-4 bg-warning/10 border-b border-warning/30">
          <h3 className="text-sm font-semibold text-warning mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Pending Approvals ({pendingActions.length})
          </h3>
          <div className="space-y-2">
            {pendingActions.map((action) => (
              <div
                key={action.id}
                className="flex items-center justify-between p-3 bg-card rounded-lg border border-warning/30"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        action.risk === "high"
                          ? "bg-destructive/10 text-destructive"
                          : action.risk === "medium"
                            ? "bg-warning/10 text-warning"
                            : "bg-success/10 text-success"
                      }`}
                    >
                      {action.risk.toUpperCase()} RISK
                    </span>
                    <span className="font-medium text-card-foreground">
                      {action.action.charAt(0).toUpperCase() + action.action.slice(1)} "{action.containerName}"
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{action.reasoning}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => rejectDockerAction(action.id)}
                    className="p-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => approveDockerAction(action.id)}
                    className="p-2 bg-success/10 text-success rounded-lg hover:bg-success/20 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 p-6 border-b border-border">
        <div className="bg-success/10 rounded-lg p-4">
          <div className="text-2xl font-bold text-success">
            {containers.filter((c) => c.status === "running").length}
          </div>
          <div className="text-sm text-muted-foreground">Running</div>
        </div>
        <div className="bg-muted rounded-lg p-4">
          <div className="text-2xl font-bold text-muted-foreground">
            {containers.filter((c) => c.status === "stopped").length}
          </div>
          <div className="text-sm text-muted-foreground">Stopped</div>
        </div>
        <div className="bg-info/10 rounded-lg p-4">
          <div className="text-2xl font-bold text-info">{containers.length}</div>
          <div className="text-sm text-muted-foreground">Total</div>
        </div>
      </div>

      {/* Containers list */}
      <div className="flex-1 overflow-auto p-6">
        <h3 className="text-sm font-semibold text-muted-foreground mb-4">CONTAINERS</h3>
        <div className="space-y-2">
          {containers.map((container) => (
            <div
              key={container.id}
              className="flex items-center justify-between p-4 bg-muted rounded-lg hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-3 h-3 rounded-full ${container.status === "running" ? "bg-success" : "bg-muted-foreground"}`}
                />
                <div>
                  <div className="font-semibold text-card-foreground">{container.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {container.image} - {container.ports}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleContainerAction(container.id, container.status === "running" ? "stop" : "start")}
                  className="p-2 hover:bg-card rounded transition-colors"
                  title={container.status === "running" ? "Stop" : "Start"}
                >
                  {container.status === "running" ? (
                    <Square className="w-4 h-4 text-destructive" />
                  ) : (
                    <Play className="w-4 h-4 text-success" />
                  )}
                </button>
                <button
                  onClick={() => handleContainerAction(container.id, "delete")}
                  className="p-2 hover:bg-card rounded transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action log */}
        {actionLog.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">AGENT ACTION LOG</h3>
            <div className="space-y-1 max-h-40 overflow-auto">
              {actionLog.slice(0, 10).map((log, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-xs text-muted-foreground py-1 border-b border-border"
                >
                  <span>{log.action}</span>
                  <span className="text-muted-foreground/70">{log.timestamp.toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
