"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Filter,
  DollarSign,
  Droplets,
  Activity,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

const revenueData = [
  { month: "Jan", revenue: 42000, expenses: 28000 },
  { month: "Feb", revenue: 45000, expenses: 29500 },
  { month: "Mar", revenue: 48000, expenses: 31000 },
  { month: "Apr", revenue: 51000, expenses: 32000 },
  { month: "May", revenue: 55000, expenses: 33500 },
  { month: "Jun", revenue: 58000, expenses: 35000 },
]

const productionData = [
  { day: "Mon", milk: 890, target: 850 },
  { day: "Tue", milk: 920, target: 850 },
  { day: "Wed", milk: 880, target: 850 },
  { day: "Thu", milk: 950, target: 850 },
  { day: "Fri", milk: 910, target: 850 },
  { day: "Sat", milk: 870, target: 850 },
  { day: "Sun", milk: 840, target: 850 },
]

const animalDistribution = [
  { name: "Cows", value: 85, color: "#10b981" },
  { name: "Buffaloes", value: 32, color: "#3b82f6" },
  { name: "Goats", value: 28, color: "#f59e0b" },
  { name: "Sheep", value: 15, color: "#8b5cf6" },
]

const healthMetrics = [
  { subject: "Nutrition", A: 85, fullMark: 100 },
  { subject: "Vaccination", A: 92, fullMark: 100 },
  { subject: "Disease Free", A: 88, fullMark: 100 },
  { subject: "Weight", A: 78, fullMark: 100 },
  { subject: "Reproduction", A: 82, fullMark: 100 },
  { subject: "Milk Quality", A: 90, fullMark: 100 },
]

const kpiCards = [
  {
    title: "Total Revenue",
    value: "$58,240",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "emerald",
  },
  {
    title: "Milk Production",
    value: "6,260 L",
    change: "+8.2%",
    trend: "up",
    icon: Droplets,
    color: "blue",
  },
  {
    title: "Health Score",
    value: "92%",
    change: "+3.1%",
    trend: "up",
    icon: Activity,
    color: "purple",
  },
  {
    title: "Profit Margin",
    value: "39.7%",
    change: "-1.2%",
    trend: "down",
    icon: TrendingUp,
    color: "amber",
  },
]

const topPerformers = [
  { name: "Bella", type: "Holstein Cow", metric: "28.5L/day", change: "+5%" },
  { name: "Daisy", type: "Jersey Cow", metric: "26.2L/day", change: "+3%" },
  { name: "Luna", type: "Murrah Buffalo", metric: "24.8L/day", change: "+7%" },
  { name: "Rosie", type: "Holstein Cow", metric: "23.1L/day", change: "+2%" },
]

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("month")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-foreground"
          >
            Reports & Analytics
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Comprehensive insights into your farm performance
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-3"
        >
          <div className="flex rounded-xl border border-border bg-card">
            {["week", "month", "year"].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 text-sm font-medium capitalize transition-colors first:rounded-l-xl last:rounded-r-xl ${
                  dateRange === range
                    ? "bg-emerald-500 text-white"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40">
            <Download className="h-4 w-4" />
            Export
          </button>
        </motion.div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div
                  className={`rounded-xl p-3 ${
                    kpi.color === "emerald"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : kpi.color === "blue"
                        ? "bg-blue-500/10 text-blue-500"
                        : kpi.color === "purple"
                          ? "bg-purple-500/10 text-purple-500"
                          : "bg-amber-500/10 text-amber-500"
                  }`}
                >
                  <kpi.icon className="h-6 w-6" />
                </div>
                <span
                  className={`flex items-center gap-1 text-sm font-medium ${
                    kpi.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {kpi.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {kpi.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">{kpi.title}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{kpi.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue vs Expenses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Revenue vs Expenses</h3>
              <p className="text-sm text-muted-foreground">Monthly comparison</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="text-sm text-muted-foreground">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="text-sm text-muted-foreground">Expenses</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#revenueGrad)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke="#f87171"
                strokeWidth={2}
                fill="url(#expenseGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Production Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Production Performance</h3>
              <p className="text-sm text-muted-foreground">Daily milk production vs target</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                }}
              />
              <Bar dataKey="milk" name="Actual" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" name="Target" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Animal Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-foreground">Animal Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RechartsPieChart>
              <Pie
                data={animalDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {animalDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {animalDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-muted-foreground">{item.name}</span>
                <span className="ml-auto text-sm font-medium text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Health Metrics Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-foreground">Health Metrics</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={healthMetrics}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <Radar
                name="Health"
                dataKey="A"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Top Performers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-foreground">Top Performers</h3>
          <div className="space-y-3">
            {topPerformers.map((animal, index) => (
              <div
                key={animal.name}
                className="flex items-center justify-between rounded-xl bg-muted/50 p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-bold text-emerald-500">
                    #{index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{animal.name}</p>
                    <p className="text-xs text-muted-foreground">{animal.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{animal.metric}</p>
                  <p className="text-xs text-emerald-500">{animal.change}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
