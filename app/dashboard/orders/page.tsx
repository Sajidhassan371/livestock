"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  ShoppingCart,
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  Plus,
  Eye,
  Download,
  CreditCard,
  TrendingUp,
  Calendar,
  DollarSign,
  User,
  Mail,
  Phone,
  FileText,
} from "lucide-react"

const orderStats = [
  { title: "Total Orders", value: "2,847", change: "+18%", icon: ShoppingCart, color: "emerald" },
  { title: "Pending Orders", value: "42", change: "-5%", icon: Clock, color: "amber" },
  { title: "Completed Today", value: "156", change: "+22%", icon: CheckCircle2, color: "blue" },
  { title: "Revenue Today", value: "$8,450", change: "+15%", icon: DollarSign, color: "purple" },
]

const orders = [
  {
    id: "ORD-2024-001",
    customer: "Green Valley Dairy",
    email: "contact@greenvalley.com",
    items: [
      { name: "Fresh Milk", quantity: "100L", price: "$200" },
      { name: "Cheese", quantity: "10kg", price: "$150" },
    ],
    total: "$350.00",
    status: "completed",
    date: "2024-01-15",
    payment: "paid",
    type: "subscription",
  },
  {
    id: "ORD-2024-002",
    customer: "Farm Fresh Market",
    email: "orders@farmfresh.com",
    items: [
      { name: "Fresh Milk", quantity: "200L", price: "$400" },
      { name: "Butter", quantity: "20kg", price: "$300" },
    ],
    total: "$700.00",
    status: "processing",
    date: "2024-01-15",
    payment: "paid",
    type: "one-time",
  },
  {
    id: "ORD-2024-003",
    customer: "Sunny Side Cafe",
    email: "orders@sunnyside.com",
    items: [{ name: "Fresh Milk", quantity: "50L", price: "$100" }],
    total: "$100.00",
    status: "pending",
    date: "2024-01-15",
    payment: "pending",
    type: "one-time",
  },
  {
    id: "ORD-2024-004",
    customer: "Metro Supermarket",
    email: "procurement@metro.com",
    items: [
      { name: "Fresh Milk", quantity: "500L", price: "$1,000" },
      { name: "Yogurt", quantity: "100kg", price: "$500" },
    ],
    total: "$1,500.00",
    status: "completed",
    date: "2024-01-14",
    payment: "paid",
    type: "subscription",
  },
  {
    id: "ORD-2024-005",
    customer: "Local Bakery",
    email: "info@localbakery.com",
    items: [
      { name: "Fresh Milk", quantity: "30L", price: "$60" },
      { name: "Cream", quantity: "5kg", price: "$75" },
    ],
    total: "$135.00",
    status: "cancelled",
    date: "2024-01-14",
    payment: "refunded",
    type: "one-time",
  },
]

const statusConfig = {
  completed: { color: "emerald", icon: CheckCircle2, label: "Completed" },
  processing: { color: "blue", icon: Package, label: "Processing" },
  pending: { color: "amber", icon: Clock, label: "Pending" },
  cancelled: { color: "red", icon: XCircle, label: "Cancelled" },
}

const paymentConfig = {
  paid: { color: "emerald", label: "Paid" },
  pending: { color: "amber", label: "Pending" },
  refunded: { color: "red", label: "Refunded" },
}

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null)

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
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
            Order Management
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Manage customer orders and subscriptions
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-3"
        >
          <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40">
            <Plus className="h-4 w-4" />
            New Order
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {orderStats.map((stat, index) => (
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

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 sm:w-72"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", "pending", "processing", "completed", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-all ${
                statusFilter === status
                  ? "bg-emerald-500 text-white"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Order ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Customer</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Total</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Payment</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order, index) => {
                const statusConf = statusConfig[order.status as keyof typeof statusConfig]
                const paymentConf = paymentConfig[order.payment as keyof typeof paymentConfig]
                return (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium text-foreground">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-foreground">{order.customer}</p>
                        <p className="text-sm text-muted-foreground">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                          order.type === "subscription"
                            ? "bg-purple-500/10 text-purple-500"
                            : "bg-blue-500/10 text-blue-500"
                        }`}
                      >
                        {order.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-foreground">{order.total}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                          statusConf.color === "emerald"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : statusConf.color === "blue"
                              ? "bg-blue-500/10 text-blue-500"
                              : statusConf.color === "amber"
                                ? "bg-amber-500/10 text-amber-500"
                                : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        <statusConf.icon className="h-3 w-3" />
                        {statusConf.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                          paymentConf.color === "emerald"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : paymentConf.color === "amber"
                              ? "bg-amber-500/10 text-amber-500"
                              : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {paymentConf.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-muted-foreground">{order.date}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                          <FileText className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg rounded-2xl bg-card p-6 shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-foreground">Order Details</h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-mono font-medium text-foreground">{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer</span>
                <span className="font-medium text-foreground">{selectedOrder.customer}</span>
              </div>
              <div className="border-t border-border pt-4">
                <p className="mb-2 font-medium text-foreground">Items</p>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-1 text-sm">
                    <span className="text-muted-foreground">
                      {item.name} ({item.quantity})
                    </span>
                    <span className="text-foreground">{item.price}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between border-t border-border pt-4">
                <span className="text-lg font-semibold text-foreground">Total</span>
                <span className="text-lg font-bold text-emerald-500">{selectedOrder.total}</span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full rounded-xl bg-emerald-500 py-3 font-medium text-white transition-all hover:bg-emerald-600"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
