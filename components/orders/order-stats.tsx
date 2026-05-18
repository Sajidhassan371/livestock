import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, Clock, CheckCircle2, XCircle } from "lucide-react"
import type { Order } from "@/lib/types/database"

interface OrderStatsProps {
  orders: Order[]
}

export function OrderStats({ orders }: OrderStatsProps) {
  const pending = orders.filter((o) => o.order_status === "pending")
  const processing = orders.filter((o) => o.order_status === "processing")
  const delivered = orders.filter((o) => o.order_status === "delivered")
  const cancelled = orders.filter((o) => o.order_status === "cancelled")

  const totalRevenue = delivered.reduce((sum, o) => sum + Number(o.total_amount), 0)
  const totalQuantity = delivered.reduce((sum, o) => sum + Number(o.quantity_liters), 0)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Pending Orders
          </CardTitle>
          <Clock className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{pending.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            {pending.reduce((sum, o) => sum + Number(o.quantity_liters), 0).toFixed(0)}L total
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Processing
          </CardTitle>
          <ShoppingCart className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{processing.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            {processing.reduce((sum, o) => sum + Number(o.quantity_liters), 0).toFixed(0)}L total
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Delivered
          </CardTitle>
          <CheckCircle2 className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{delivered.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Rs. {totalRevenue.toLocaleString()} revenue
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Milk Sold
          </CardTitle>
          <XCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{totalQuantity.toFixed(0)}L</div>
          <p className="mt-1 text-xs text-muted-foreground">
            {cancelled.length} cancelled orders
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
