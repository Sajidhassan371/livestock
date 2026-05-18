"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Wheat,
  Droplets,
  Clock,
  Plus,
  Calendar,
  Bell,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Edit,
  Trash2,
  Search,
  Filter,
} from "lucide-react"

const feedingStats = [
  { title: "Daily Feed Cost", value: "$1,240", change: "-5%", icon: Wheat, color: "emerald" },
  { title: "Water Usage", value: "8,500 L", change: "+2%", icon: Droplets, color: "blue" },
  { title: "Feedings Today", value: "6/8", change: "75%", icon: CheckCircle2, color: "purple" },
  { title: "Pending Alerts", value: "3", change: "", icon: Bell, color: "amber" },
]

const feedingSchedule = [
  {
    id: 1,
    time: "05:00 AM",
    type: "Morning Feed",
    animals: "All Cattle",
    feed: "Mixed Ration + Hay",
    quantity: "450 kg",
    status: "completed",
  },
  {
    id: 2,
    time: "06:30 AM",
    type: "Water Refill",
    animals: "All Animals",
    feed: "Fresh Water",
    quantity: "2000 L",
    status: "completed",
  },
  {
    id: 3,
    time: "10:00 AM",
    type: "Calf Feeding",
    animals: "Calves (0-3 months)",
    feed: "Milk + Starter",
    quantity: "80 L",
    status: "completed",
  },
  {
    id: 4,
    time: "12:00 PM",
    type: "Supplement",
    animals: "Lactating Cows",
    feed: "Protein Supplement",
    quantity: "50 kg",
    status: "in-progress",
  },
  {
    id: 5,
    time: "03:00 PM",
    type: "Afternoon Feed",
    animals: "All Cattle",
    feed: "Green Fodder",
    quantity: "350 kg",
    status: "pending",
  },
  {
    id: 6,
    time: "05:00 PM",
    type: "Evening Feed",
    animals: "All Animals",
    feed: "Mixed Ration",
    quantity: "400 kg",
    status: "pending",
  },
]

const nutritionPlans = [
  {
    category: "Lactating Cows",
    count: 45,
    dailyFeed: "18-22 kg",
    protein: "16-18%",
    energy: "High",
    minerals: "Calcium+",
  },
  {
    category: "Dry Cows",
    count: 20,
    dailyFeed: "12-14 kg",
    protein: "12-14%",
    energy: "Medium",
    minerals: "Standard",
  },
  {
    category: "Calves (0-3m)",
    count: 15,
    dailyFeed: "4-5 L milk",
    protein: "Milk-based",
    energy: "High",
    minerals: "Growth+",
  },
  {
    category: "Heifers",
    count: 18,
    dailyFeed: "10-12 kg",
    protein: "14-16%",
    energy: "Medium",
    minerals: "Standard",
  },
]

const aiRecommendations = [
  {
    title: "Increase Protein for Top Producers",
    description: "Bella and Daisy show potential for 10% more milk with added protein supplement.",
    priority: "high",
  },
  {
    title: "Optimize Water Schedule",
    description: "Water consumption peaks at 2 PM. Consider additional refill at this time.",
    priority: "medium",
  },
  {
    title: "Switch to Local Hay Supplier",
    description: "Local supplier offers 15% cost savings without quality compromise.",
    priority: "low",
  },
]

export default function FeedingPage() {
  const [searchTerm, setSearchTerm] = useState("")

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
            Food & Water Schedule
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Manage feeding schedules and nutrition plans
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-3"
        >
          <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent">
            <Calendar className="h-4 w-4" />
            View Calendar
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40">
            <Plus className="h-4 w-4" />
            Add Schedule
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {feedingStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
                {stat.change && (
                  <p className="mt-1 flex items-center gap-1 text-sm text-emerald-500">
                    <TrendingUp className="h-3 w-3" />
                    {stat.change}
                  </p>
                )}
              </div>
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
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card"
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <h3 className="text-lg font-semibold text-foreground">Today&apos;s Schedule</h3>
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
          <div className="divide-y divide-border">
            {feedingSchedule.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <span className="mt-1 text-sm font-medium text-foreground">{item.time}</span>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div>
                    <h4 className="font-medium text-foreground">{item.type}</h4>
                    <p className="text-sm text-muted-foreground">{item.animals}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.feed} - {item.quantity}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.status === "completed"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : item.status === "in-progress"
                          ? "bg-blue-500/10 text-blue-500"
                          : "bg-amber-500/10 text-amber-500"
                    }`}
                  >
                    {item.status === "in-progress" ? "In Progress" : item.status}
                  </span>
                  <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                    <Edit className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">AI Recommendations</h3>
            <div className="space-y-3">
              {aiRecommendations.map((rec, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <h4 className="font-medium text-foreground">{rec.title}</h4>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        rec.priority === "high"
                          ? "bg-red-500/10 text-red-500"
                          : rec.priority === "medium"
                            ? "bg-amber-500/10 text-amber-500"
                            : "bg-blue-500/10 text-blue-500"
                      }`}
                    >
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Nutrition Plans */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-border bg-card"
      >
        <div className="border-b border-border p-4">
          <h3 className="text-lg font-semibold text-foreground">Nutrition Plans</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Count</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Daily Feed</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Protein</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Energy</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Minerals</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {nutritionPlans.map((plan, index) => (
                <tr key={index} className="transition-colors hover:bg-muted/30">
                  <td className="px-6 py-4 font-medium text-foreground">{plan.category}</td>
                  <td className="px-6 py-4 text-muted-foreground">{plan.count}</td>
                  <td className="px-6 py-4 text-muted-foreground">{plan.dailyFeed}</td>
                  <td className="px-6 py-4 text-muted-foreground">{plan.protein}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        plan.energy === "High"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-blue-500/10 text-blue-500"
                      }`}
                    >
                      {plan.energy}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{plan.minerals}</td>
                  <td className="px-6 py-4">
                    <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                      <Edit className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
