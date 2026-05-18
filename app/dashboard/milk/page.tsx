"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Droplets,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  Search,
  Award,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  FileSpreadsheet,
  FileText,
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
  PieChart,
  Pie,
  Cell,
} from "recharts"

const dailyProduction = [
  { day: "Mon", morning: 450, evening: 380 },
  { day: "Tue", morning: 520, evening: 420 },
  { day: "Wed", morning: 480, evening: 390 },
  { day: "Thu", morning: 550, evening: 450 },
  { day: "Fri", morning: 490, evening: 410 },
  { day: "Sat", morning: 530, evening: 440 },
  { day: "Sun", morning: 510, evening: 430 },
]

const monthlyTrend = [
  { month: "Jan", production: 12500 },
  { month: "Feb", production: 13200 },
  { month: "Mar", production: 14100 },
  { month: "Apr", production: 13800 },
  { month: "May", production: 15200 },
  { month: "Jun", production: 16100 },
]

const animalProduction = [
  { name: "Cows", value: 65, color: "#10b981" },
  { name: "Buffaloes", value: 25, color: "#3b82f6" },
  { name: "Goats", value: 10, color: "#f59e0b" },
]

const topProducers = [
  { id: "COW-001", name: "Bella", breed: "Holstein", daily: 28.5, trend: "up" },
  { id: "COW-003", name: "Daisy", breed: "Jersey", daily: 26.2, trend: "up" },
  { id: "BUF-002", name: "Luna", breed: "Murrah", daily: 24.8, trend: "down" },
  { id: "COW-005", name: "Rosie", breed: "Holstein", daily: 23.1, trend: "up" },
  { id: "BUF-001", name: "Star", breed: "Murrah", daily: 22.5, trend: "stable" },
]

const milkRecords = [
  { id: 1, date: "2024-01-15", animal: "Bella", morning: 15.2, evening: 13.3, quality: "A+", fat: "4.2%" },
  { id: 2, date: "2024-01-15", animal: "Daisy", morning: 14.1, evening: 12.1, quality: "A", fat: "4.0%" },
  { id: 3, date: "2024-01-15", animal: "Luna", morning: 13.5, evening: 11.3, quality: "A+", fat: "4.5%" },
  { id: 4, date: "2024-01-15", animal: "Rosie", morning: 12.8, evening: 10.3, quality: "A", fat: "3.9%" },
  { id: 5, date: "2024-01-15", animal: "Star", morning: 12.2, evening: 10.3, quality: "A+", fat: "4.3%" },
]

const stats = [
  {
    title: "Today's Production",
    value: "892 L",
    change: "+8.2%",
    trend: "up",
    icon: Droplets,
    color: "emerald",
  },
  {
    title: "Weekly Average",
    value: "6,240 L",
    change: "+5.4%",
    trend: "up",
    icon: BarChart3,
    color: "blue",
  },
  {
    title: "Monthly Total",
    value: "26,450 L",
    change: "+12.1%",
    trend: "up",
    icon: TrendingUp,
    color: "purple",
  },
  {
    title: "Revenue (MTD)",
    value: "$15,870",
    change: "+9.8%",
    trend: "up",
    icon: Award,
    color: "amber",
  },
]

export default function MilkProductionPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [dateFilter, setDateFilter] = useState("week")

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
            Milk Production
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Track and analyze milk production across your farm
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-3"
        >
          <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent">
            <FileSpreadsheet className="h-4 w-4" />
            Export Excel
          </button>
          <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent">
            <FileText className="h-4 w-4" />
            Export PDF
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40">
            <Droplets className="h-4 w-4" />
            Record Production
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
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
                    stat.color === "emerald"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : stat.color === "blue"
                        ? "bg-blue-500/10 text-blue-500"
                        : stat.color === "purple"
                          ? "bg-purple-500/10 text-purple-500"
                          : "bg-amber-500/10 text-amber-500"
                  }`}
                >
                  <stat.icon className="h-6 w-6" />
                </div>
                <span
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Daily Production Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Daily Production</h3>
              <p className="text-sm text-muted-foreground">Morning vs Evening collection</p>
            </div>
            <div className="flex gap-2">
              {["week", "month", "year"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setDateFilter(filter)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
                    dateFilter === filter
                      ? "bg-emerald-500 text-white"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyProduction}>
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
              <Bar dataKey="morning" name="Morning" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="evening" name="Evening" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Production by Animal Type */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-foreground">By Animal Type</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={animalProduction}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {animalProduction.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {animalProduction.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-foreground">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Monthly Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-border bg-card p-6"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Monthly Trend</h3>
            <p className="text-sm text-muted-foreground">Production over the last 6 months</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={monthlyTrend}>
            <defs>
              <linearGradient id="productionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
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
              dataKey="production"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#productionGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Top Producers & Records */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Producers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Top Producers</h3>
            <Award className="h-5 w-5 text-amber-500" />
          </div>
          <div className="space-y-3">
            {topProducers.map((animal, index) => (
              <div
                key={animal.id}
                className="flex items-center justify-between rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-bold text-emerald-500">
                    #{index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{animal.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {animal.id} - {animal.breed}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-foreground">{animal.daily}L</span>
                  {animal.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                  ) : animal.trend === "down" ? (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Records */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recent Records</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-9 w-40 rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Animal</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Morning</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Evening</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Quality</th>
                </tr>
              </thead>
              <tbody>
                {milkRecords
                  .filter((r) => r.animal.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((record) => (
                    <tr key={record.id} className="border-b border-border/50">
                      <td className="py-3 text-sm font-medium text-foreground">{record.animal}</td>
                      <td className="py-3 text-sm text-muted-foreground">{record.morning}L</td>
                      <td className="py-3 text-sm text-muted-foreground">{record.evening}L</td>
                      <td className="py-3">
                        <span className="inline-flex rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-500">
                          {record.quality}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
