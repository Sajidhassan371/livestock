"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Users,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Phone,
  Mail,
  Calendar,
  Clock,
  DollarSign,
  Star,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Edit,
  Trash2,
  Eye,
  Award,
  Briefcase,
} from "lucide-react"

const workerStats = [
  { title: "Total Workers", value: "24", change: "+2", icon: Users, color: "emerald" },
  { title: "On Duty Today", value: "18", change: "+3", icon: CheckCircle2, color: "blue" },
  { title: "Avg. Performance", value: "87%", change: "+5%", icon: TrendingUp, color: "purple" },
  { title: "Monthly Payroll", value: "$48,500", change: "+8%", icon: DollarSign, color: "amber" },
]

const workers = [
  {
    id: 1,
    name: "John Smith",
    role: "Farm Manager",
    department: "Management",
    phone: "+1 234-567-8901",
    email: "john.smith@farm.com",
    status: "active",
    performance: 95,
    salary: "$4,500",
    joinDate: "2022-03-15",
    shift: "Morning",
    avatar: "JS",
  },
  {
    id: 2,
    name: "Maria Garcia",
    role: "Veterinarian",
    department: "Health",
    phone: "+1 234-567-8902",
    email: "maria.garcia@farm.com",
    status: "active",
    performance: 92,
    salary: "$5,200",
    joinDate: "2021-06-20",
    shift: "Flexible",
    avatar: "MG",
  },
  {
    id: 3,
    name: "David Wilson",
    role: "Milking Specialist",
    department: "Production",
    phone: "+1 234-567-8903",
    email: "david.wilson@farm.com",
    status: "active",
    performance: 88,
    salary: "$3,200",
    joinDate: "2023-01-10",
    shift: "Morning",
    avatar: "DW",
  },
  {
    id: 4,
    name: "Sarah Johnson",
    role: "Feed Manager",
    department: "Nutrition",
    phone: "+1 234-567-8904",
    email: "sarah.johnson@farm.com",
    status: "on-leave",
    performance: 85,
    salary: "$3,000",
    joinDate: "2022-08-05",
    shift: "Day",
    avatar: "SJ",
  },
  {
    id: 5,
    name: "Michael Brown",
    role: "Driver",
    department: "Delivery",
    phone: "+1 234-567-8905",
    email: "michael.brown@farm.com",
    status: "active",
    performance: 90,
    salary: "$2,800",
    joinDate: "2023-04-12",
    shift: "Morning",
    avatar: "MB",
  },
  {
    id: 6,
    name: "Emily Davis",
    role: "Animal Caretaker",
    department: "Care",
    phone: "+1 234-567-8906",
    email: "emily.davis@farm.com",
    status: "inactive",
    performance: 78,
    salary: "$2,500",
    joinDate: "2022-11-30",
    shift: "Night",
    avatar: "ED",
  },
]

const shifts = [
  { name: "Morning Shift", time: "5:00 AM - 1:00 PM", workers: 8 },
  { name: "Day Shift", time: "9:00 AM - 5:00 PM", workers: 6 },
  { name: "Evening Shift", time: "1:00 PM - 9:00 PM", workers: 4 },
  { name: "Night Shift", time: "9:00 PM - 5:00 AM", workers: 2 },
]

export default function WorkersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedWorker, setSelectedWorker] = useState<typeof workers[0] | null>(null)

  const filteredWorkers = workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.role.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || worker.status === statusFilter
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
            Worker Management
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Manage your farm workforce and schedules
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
            Add Worker
          </button>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {workerStats.map((stat, index) => (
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
        {/* Workers List */}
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
                placeholder="Search workers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 sm:w-64"
              />
            </div>
            <div className="flex gap-2">
              {["all", "active", "on-leave", "inactive"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-all ${
                    statusFilter === status
                      ? "bg-emerald-500 text-white"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {status === "on-leave" ? "On Leave" : status}
                </button>
              ))}
            </div>
          </div>

          {/* Workers Grid */}
          <div className="grid gap-4 p-4 sm:grid-cols-2">
            {filteredWorkers.map((worker, index) => (
              <motion.div
                key={worker.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group rounded-xl border border-border bg-card p-4 transition-all hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-lg font-bold text-white">
                      {worker.avatar}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{worker.name}</h4>
                      <p className="text-sm text-muted-foreground">{worker.role}</p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      worker.status === "active"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : worker.status === "on-leave"
                          ? "bg-amber-500/10 text-amber-500"
                          : "bg-red-500/10 text-red-500"
                    }`}
                  >
                    {worker.status === "on-leave" ? "On Leave" : worker.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    {worker.department}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {worker.shift} Shift
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Performance</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${worker.performance}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground">{worker.performance}%</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2 border-t border-border pt-4">
                  <button
                    onClick={() => setSelectedWorker(worker)}
                    className="flex-1 rounded-lg bg-muted py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <Eye className="mr-2 inline-block h-4 w-4" />
                    View
                  </button>
                  <button className="rounded-lg bg-muted px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                    <Edit className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Shift Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Shift Schedule</h3>
            <div className="space-y-3">
              {shifts.map((shift) => (
                <div
                  key={shift.name}
                  className="rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{shift.name}</p>
                      <p className="text-sm text-muted-foreground">{shift.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold text-foreground">{shift.workers}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performers */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Top Performers</h3>
              <Award className="h-5 w-5 text-amber-500" />
            </div>
            <div className="space-y-3">
              {workers
                .sort((a, b) => b.performance - a.performance)
                .slice(0, 3)
                .map((worker, index) => (
                  <div
                    key={worker.id}
                    className="flex items-center justify-between rounded-xl bg-muted/50 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                          index === 0
                            ? "bg-amber-500/10 text-amber-500"
                            : index === 1
                              ? "bg-zinc-400/10 text-zinc-400"
                              : "bg-orange-700/10 text-orange-700"
                        }`}
                      >
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{worker.name}</p>
                        <p className="text-xs text-muted-foreground">{worker.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-500" />
                      <span className="font-semibold text-foreground">{worker.performance}%</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Worker Detail Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl bg-card p-6 shadow-xl"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-2xl font-bold text-white">
                  {selectedWorker.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{selectedWorker.name}</h3>
                  <p className="text-muted-foreground">{selectedWorker.role}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedWorker(null)}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-medium text-foreground">{selectedWorker.department}</p>
                </div>
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-sm text-muted-foreground">Shift</p>
                  <p className="font-medium text-foreground">{selectedWorker.shift}</p>
                </div>
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-sm text-muted-foreground">Salary</p>
                  <p className="font-medium text-foreground">{selectedWorker.salary}</p>
                </div>
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-sm text-muted-foreground">Join Date</p>
                  <p className="font-medium text-foreground">{selectedWorker.joinDate}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{selectedWorker.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{selectedWorker.email}</span>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Performance</span>
                  <span className="font-semibold text-foreground">{selectedWorker.performance}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600"
                    style={{ width: `${selectedWorker.performance}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => setSelectedWorker(null)}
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
