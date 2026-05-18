"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import type { DailyMilkStock } from "@/lib/types/database"

interface MilkChartProps {
  data: DailyMilkStock[]
}

export function MilkProductionChart({ data }: MilkChartProps) {
  // Format data for the chart
  const chartData = data
    .slice(0, 14) // Last 14 days
    .reverse()
    .map((item) => ({
      date: new Date(item.production_date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      cow: Number(item.cow_production) || 0,
      buffalo: Number(item.buffalo_production) || 0,
      goat: Number(item.goat_production) || 0,
      total: Number(item.total_production) || 0,
    }))

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-foreground">Milk Production (Last 14 Days)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorCow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142, 76%, 46%)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="hsl(142, 76%, 46%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBuffalo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(220, 70%, 50%)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="hsl(220, 70%, 50%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorGoat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(45, 93%, 47%)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="hsl(45, 93%, 47%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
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
                tickFormatter={(value) => `${value}L`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="cow"
                name="Cow"
                stroke="hsl(142, 76%, 46%)"
                fillOpacity={1}
                fill="url(#colorCow)"
              />
              <Area
                type="monotone"
                dataKey="buffalo"
                name="Buffalo"
                stroke="hsl(220, 70%, 50%)"
                fillOpacity={1}
                fill="url(#colorBuffalo)"
              />
              <Area
                type="monotone"
                dataKey="goat"
                name="Goat"
                stroke="hsl(45, 93%, 47%)"
                fillOpacity={1}
                fill="url(#colorGoat)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
