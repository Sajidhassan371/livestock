"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Truck,
  Package,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Plus,
  Phone,
  Navigation,
  DollarSign,
  TrendingUp,
  Calendar,
  User,
} from "lucide-react"

const deliveryStats = [
  { title: "Total Deliveries", value: "1,248", change: "+12%", icon: Truck, color: "emerald" },
  { title: "Pending", value: "24", change: "-8%", icon: Clock, color: "amber" },
  { title: "Completed Today", value: "86", change: "+15%", icon: CheckCircle2, color: "blue" },
  { title: "Revenue Today", value: "$2,450", change: "+9%", icon: DollarSign, color: "purple" },
]

const deliveries = [
  {
    id: "DEL-001",
    customer: "John Smith",
    address: "123 Farm Road, Springfield",
    phone: "+1 234-567-8901",
    items: "20L Milk, 2kg Cheese",
    amount: "$45.00",
    status: "delivered",
    time: "08:30 AM",
    driver: "Mike Wilson",
  },
  {
    id: "DEL-002",
    customer: "Sarah Johnson",
    address: "456 Green Valley, Oakville",
    phone: "+1 234-567-8902",
    items: "30L Milk",
    amount: "$60.00",
    status: "in-transit",
    time: "09:15 AM",
    driver: "Tom Brown",
  },
  {
    id: "DEL-003",
    customer: "Farm Fresh Market",
    address: "789 Market Street, Downtown",
    phone: "+1 234-567-8903",
    items: "100L Milk, 5kg Butter",
    amount: "$250.00",
    status: "pending",
    time: "10:00 AM",
    driver: "Unassigned",
  },
  {
    id: "DEL-004",
    customer: "Dairy Delight Shop",
    address: "321 Commerce Ave, Westside",
    phone: "+1 234-567-8904",
    items: "50L Milk, 3kg Cheese",
    amount: "$125.00",
    status: "in-transit",
    time: "10:30 AM",
    driver: "Mike Wilson",
  },
  {
    id: "DEL-005",
    customer: "Emily Davis",
    address: "555 Sunset Blvd, Hillside",
    phone: "+1 234-567-8905",
    items: "10L Milk",
    amount: "$20.00",
    status: "cancelled",
    time: "11:00 AM",
    driver: "N/A",
  },
]

const drivers = [
  { id: 1, name: "Mike Wilson", deliveries: 12, status: "active", vehicle: "Van-01" },
  { id: 2, name: "Tom Brown", deliveries: 8, status: "active", vehicle: "Van-02" },
  { id: 3, name: "James Lee", deliveries: 0, status: "available", vehicle: "Van-03" },
]

const statusConfig = {
  delivered: { color: "emerald", icon: CheckCircle2, label: "Delivered" },
  "in-transit": { color: "blue", icon: Truck, label: "In Transit" },
  pending: { color: "amber", icon: Clock, label: "Pending" },
  cancelled: { color: "red", icon: XCircle, label: "Cancelled" },
}

export default function DeliveryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredDeliveries = deliveries.filter((d) => {
    const matchesSearch =
      d.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || d.status === statusFilter
    return matchesSearch && matchesStatus
  })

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
            Delivery Management
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Track and manage all milk deliveries
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-3"
        >
          <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent">
            <Calendar className="h-4 w-4" />
            Schedule
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40">
            <Plus className="h-4 w-4" />
            New Delivery
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {deliveryStats.map((stat, index) => (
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
                <p className="mt-1 flex items-center gap-1 text-sm text-emerald-500">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </p>
              </div>
              <div
                className={`rounded-xl p-3 ${
                  stat.color === "emerald"
                    ? "bg-emerald-500/10 text-emerald-500"
                    : stat.color === "amber"
                      ? "bg-amber-500/10 text-amber-500"
                      : stat.color === "blue"
                        ? "bg-blue-500/10 text-blue-500"
                        : "bg-purple-500/10 text-purple-500"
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
        {/* Deliveries List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card"
        >
          {/* Filters */}
          <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search deliveries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 sm:w-64"
              />
            </div>
            <div className="flex gap-2">
              {["all", "pending", "in-transit", "delivered", "cancelled"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-all ${
                    statusFilter === status
                      ? "bg-emerald-500 text-white"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {status === "all" ? "All" : status.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Items */}
          <div className="divide-y divide-border">
            {filteredDeliveries.map((delivery, index) => {
              const config = statusConfig[delivery.status as keyof typeof statusConfig]
              return (
                <motion.div
                  key={delivery.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-muted-foreground">
                          {delivery.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                            config.color === "emerald"
                              ? "bg-emerald-500/10 text-emerald-500"
                              : config.color === "blue"
                                ? "bg-blue-500/10 text-blue-500"
                                : config.color === "amber"
                                  ? "bg-amber-500/10 text-amber-500"
                                  : "bg-red-500/10 text-red-500"
                          }`}
                        >
                          <config.icon className="h-3 w-3" />
                          {config.label}
                        </span>
                      </div>
                      <h4 className="mt-2 font-semibold text-foreground">{delivery.customer}</h4>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {delivery.address}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {delivery.time}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        <span className="font-medium">Items:</span> {delivery.items}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                      <span className="text-lg font-bold text-foreground">{delivery.amount}</span>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        {delivery.driver}
                      </div>
                      <div className="flex gap-2">
                        <button className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                          <Phone className="h-4 w-4" />
                        </button>
                        <button className="rounded-lg bg-muted p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                          <Navigation className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Drivers Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {/* Active Drivers */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Delivery Drivers</h3>
            <div className="space-y-3">
              {drivers.map((driver) => (
                <div
                  key={driver.id}
                  className="flex items-center justify-between rounded-xl bg-muted/50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 font-semibold text-emerald-500">
                      {driver.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{driver.name}</p>
                      <p className="text-sm text-muted-foreground">{driver.vehicle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{driver.deliveries}</p>
                    <span
                      className={`text-xs font-medium ${
                        driver.status === "active" ? "text-emerald-500" : "text-blue-500"
                      }`}
                    >
                      {driver.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Quick Actions</h3>
            <div className="space-y-3">
              <button className="flex w-full items-center gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
                <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
                  <Truck className="h-5 w-5" />
                </div>
                <span className="font-medium text-foreground">Assign Driver</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
                <div className="rounded-lg bg-blue-500/10 p-2 text-blue-500">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="font-medium text-foreground">Optimize Routes</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
                <div className="rounded-lg bg-amber-500/10 p-2 text-amber-500">
                  <Package className="h-5 w-5" />
                </div>
                <span className="font-medium text-foreground">Bulk Dispatch</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
