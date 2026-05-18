import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { NotificationsList } from "@/components/notifications/notifications-list"
import type { Notification } from "@/lib/types/database"

export default async function NotificationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: notifications } = await supabase
    .from("notifications")
    .select("*")
    .order("created_at", { ascending: false })

  const unreadCount = (notifications || []).filter((n) => !n.is_read).length

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Notifications" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
          <p className="text-muted-foreground">
            {unreadCount > 0 
              ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
              : "All caught up!"
            }
          </p>
        </div>

        <NotificationsList notifications={(notifications || []) as Notification[]} />
      </div>
    </div>
  )
}
