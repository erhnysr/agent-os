"use client"

import { Calendar, Mail, MessageSquare, X } from "lucide-react"

interface NotificationCenterProps {
  onClose: () => void
}

const notifications = [
  {
    icon: Mail,
    app: "Mail",
    title: "New message from John",
    message: "Hey, can we meet tomorrow?",
    time: "5 min ago",
  },
  {
    icon: Calendar,
    app: "Calendar",
    title: "Meeting in 30 minutes",
    message: "Team standup at 2:00 PM",
    time: "25 min ago",
  },
  {
    icon: MessageSquare,
    app: "Messages",
    title: "Sarah sent you a message",
    message: "Thanks for your help!",
    time: "1 hour ago",
  },
]

export function NotificationCenter({ onClose }: NotificationCenterProps) {
  return (
    <div className="fixed top-7 right-0 w-[380px] h-[calc(100vh-7rem)] glass-elevated border-l border-glass-border-subtle z-[60] flex flex-col animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-glass-border-subtle">
        <h2 className="font-semibold text-lg text-foreground">Notification Center</h2>
        <button onClick={onClose} className="hover:bg-glass-hover p-1 rounded-lg transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Notifications */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {notifications.map((notification, index) => (
          <div key={index} className="glass glass-border rounded-xl p-4 hover:bg-glass-hover transition-colors">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                <notification.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm text-foreground">{notification.app}</span>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </div>
                <div className="font-medium text-sm mb-1 text-foreground">{notification.title}</div>
                <div className="text-sm text-muted-foreground">{notification.message}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Widgets section */}
      <div className="border-t border-glass-border-subtle p-4">
        <div className="text-xs font-semibold text-muted-foreground mb-3">WIDGETS</div>
        <div className="bg-gradient-to-br from-primary to-info rounded-xl p-4 text-primary-foreground">
          <div className="text-sm font-semibold mb-1">Weather</div>
          <div className="text-2xl font-bold">72°F</div>
          <div className="text-xs opacity-80">Partly Cloudy</div>
        </div>
      </div>
    </div>
  )
}
