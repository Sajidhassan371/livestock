"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import type { Order } from "@/lib/types/database"

interface OrdersChartProps {
  orders: Order[]
}

export function OrdersChart({ orders }: OrdersChartProps) {
  // Group orders by status
  const statusCounts = orders.reduce((acc, order) => {
    acc[order.order_status] = (acc[order.order_status] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const chartData = [
    { status: "Pending", count: statusCounts.pending || 0, color: "hsl(45, 93%, 47%)" },
    { status: "Processing", count: statusCounts.processing || 0, color: "hsl(220, 70%, 50%)" },
    { status: "Delivered", count: statusCounts.delivered || 0, color: "hsl(142, 76%, 46%)" },
    { status: "Cancelled", count: statusCounts.cancelled || 0, color: "hsl(0, 84%, 60%)" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Orders by Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="status"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
