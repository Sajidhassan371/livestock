import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Milk, TrendingUp, Calendar, BarChart3 } from "lucide-react"
import type { DailyMilkStock } from "@/lib/types/database"

interface MilkStatsProps {
  milkStock: DailyMilkStock[]
}

export function MilkStats({ milkStock }: MilkStatsProps) {
  const today = milkStock[0]
  const yesterday = milkStock[1]
  const thisWeek = milkStock.slice(0, 7)
  const lastWeek = milkStock.slice(7, 14)

  const todayTotal = Number(today?.total_production) || 0
  const yesterdayTotal = Number(yesterday?.total_production) || 0
  const dailyChange = yesterdayTotal > 0 
    ? ((todayTotal - yesterdayTotal) / yesterdayTotal * 100).toFixed(1)
    : "0"

  const thisWeekTotal = thisWeek.reduce((sum, d) => sum + Number(d.total_production), 0)
  const lastWeekTotal = lastWeek.reduce((sum, d) => sum + Number(d.total_production), 0)
  const weeklyChange = lastWeekTotal > 0
    ? ((thisWeekTotal - lastWeekTotal) / lastWeekTotal * 100).toFixed(1)
    : "0"

  const avgDaily = thisWeek.length > 0
    ? (thisWeekTotal / thisWeek.length).toFixed(1)
    : "0"

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Today&apos;s Production
          </CardTitle>
          <Milk className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{todayTotal.toFixed(1)}L</div>
          <p className="mt-1 text-xs text-muted-foreground">
            <span className={Number(dailyChange) >= 0 ? "text-primary" : "text-destructive"}>
              {Number(dailyChange) >= 0 ? "+" : ""}{dailyChange}%
            </span>{" "}
            vs yesterday
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            This Week
          </CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{thisWeekTotal.toFixed(1)}L</div>
          <p className="mt-1 text-xs text-muted-foreground">
            <span className={Number(weeklyChange) >= 0 ? "text-primary" : "text-destructive"}>
              {Number(weeklyChange) >= 0 ? "+" : ""}{weeklyChange}%
            </span>{" "}
            vs last week
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Daily Average
          </CardTitle>
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{avgDaily}L</div>
          <p className="mt-1 text-xs text-muted-foreground">Over last 7 days</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Animals Milked Today
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{today?.animals_milked || 0}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            {Number(today?.cow_production || 0).toFixed(0)}L cow, {Number(today?.buffalo_production || 0).toFixed(0)}L buffalo, {Number(today?.goat_production || 0).toFixed(0)}L goat
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
