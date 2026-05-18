"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, ShoppingCart, Package, HeartPulse, Check, CheckCheck } from "lucide-react"
import type { Notification } from "@/lib/types/database"
import { useTransition } from "react"
import { markAsRead, markAllAsRead } from "@/app/dashboard/notifications/actions"
import { cn } from "@/lib/utils"

interface NotificationsListProps {
  notifications: Notification[]
}

const typeIcons = {
  order: ShoppingCart,
  stock: Package,
  health: HeartPulse,
  general: Bell,
}

const typeColors = {
  order: "text-blue-500",
  stock: "text-yellow-500",
  health: "text-red-500",
  general: "text-muted-foreground",
}

const typeBadgeColors = {
  order: "bg-blue-500/20 text-blue-500 border-blue-500/50",
  stock: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
  health: "bg-red-500/20 text-red-500 border-red-500/50",
  general: "bg-gray-500/20 text-gray-500 border-gray-500/50",
}

function formatTimeAgo(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
}

export function NotificationsList({ notifications }: NotificationsListProps) {
  const [isPending, startTransition] = useTransition()

  const handleMarkAsRead = (id: string) => {
    startTransition(async () => {
      await markAsRead(id)
    })
  }

  const handleMarkAllAsRead = () => {
    startTransition(async () => {
      await markAllAsRead()
    })
  }

  const unreadNotifications = notifications.filter((n) => !n.is_read)
  const readNotifications = notifications.filter((n) => n.is_read)

  return (
    <div className="space-y-6">
      {unreadNotifications.length > 0 && (
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-foreground">Unread</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMarkAllAsRead}
            disabled={isPending}
          >
            <CheckCheck className="mr-2 h-4 w-4" />
            Mark all as read
          </Button>
        </div>
      )}

      {notifications.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Bell className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-medium text-foreground">No notifications</h3>
            <p className="text-muted-foreground text-sm">
              You&apos;re all caught up! Check back later.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {unreadNotifications.map((notification) => {
            const Icon = typeIcons[notification.notification_type]
            return (
              <Card
                key={notification.id}
                className={cn(
                  "transition-colors hover:bg-secondary/50",
                  "border-l-4 border-l-primary"
                )}
              >
                <CardContent className="flex items-start gap-4 py-4">
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary",
                    typeColors[notification.notification_type]
                  )}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-medium text-foreground">
                          {notification.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          variant="outline"
                          className={typeBadgeColors[notification.notification_type]}
                        >
                          {notification.notification_type}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(notification.created_at)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleMarkAsRead(notification.id)}
                        disabled={isPending}
                      >
                        <Check className="mr-1 h-3 w-3" />
                        Mark read
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {readNotifications.length > 0 && (
            <>
              <h3 className="font-medium text-foreground pt-4">Earlier</h3>
              {readNotifications.map((notification) => {
                const Icon = typeIcons[notification.notification_type]
                return (
                  <Card
                    key={notification.id}
                    className="opacity-60 hover:opacity-100 transition-opacity"
                  >
                    <CardContent className="flex items-start gap-4 py-4">
                      <div className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary",
                        typeColors[notification.notification_type]
                      )}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-medium text-foreground">
                              {notification.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {notification.message}
                            </p>
                          </div>
                          <Badge
                            variant="outline"
                            className={typeBadgeColors[notification.notification_type]}
                          >
                            {notification.notification_type}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground mt-2 block">
                          {formatTimeAgo(notification.created_at)}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </>
          )}
        </div>
      )}
    </div>
  )
}
