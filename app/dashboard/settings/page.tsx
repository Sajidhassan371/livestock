"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Mail,
  Smartphone,
  Moon,
  Sun,
  Monitor,
  Save,
  RefreshCw,
  Check,
  X,
  ChevronRight,
  Key,
  CreditCard,
  Users,
  Building,
  HelpCircle,
  FileText,
  Download,
  Trash2,
  AlertTriangle,
} from "lucide-react"

const settingsSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
  { id: "language", label: "Language", icon: Globe },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "team", label: "Team", icon: Users },
  { id: "data", label: "Data & Export", icon: Database },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system")
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    vaccineReminders: true,
    healthAlerts: true,
    productionReports: true,
    deliveryUpdates: false,
  })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Profile Information</h3>
              <div className="flex items-start gap-6">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-3xl font-bold text-white">
                    JD
                  </div>
                  <button className="absolute -bottom-2 -right-2 rounded-full bg-card p-2 shadow-lg transition-colors hover:bg-muted">
                    <Palette className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="flex-1 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-foreground">First Name</label>
                      <input
                        type="text"
                        defaultValue="John"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-foreground">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Doe"
                        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                    <input
                      type="email"
                      defaultValue="john.doe@farmtech.com"
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+1 234-567-8900"
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Farm Information</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Farm Name</label>
                  <input
                    type="text"
                    defaultValue="Green Valley Farm"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Farm Size</label>
                  <input
                    type="text"
                    defaultValue="250 acres"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Address</label>
                  <textarea
                    rows={2}
                    defaultValue="123 Farm Road, Springfield, State 12345"
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Notification Channels</h3>
              <div className="space-y-4">
                {[
                  { key: "email", label: "Email Notifications", icon: Mail, desc: "Receive updates via email" },
                  { key: "push", label: "Push Notifications", icon: Bell, desc: "Browser and mobile push" },
                  { key: "sms", label: "SMS Notifications", icon: Smartphone, desc: "Text message alerts" },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key as keyof typeof prev],
                        }))
                      }
                      className={`relative h-6 w-11 rounded-full transition-colors ${
                        notifications[item.key as keyof typeof notifications]
                          ? "bg-emerald-500"
                          : "bg-muted"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          notifications[item.key as keyof typeof notifications]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Alert Types</h3>
              <div className="space-y-3">
                {[
                  { key: "vaccineReminders", label: "Vaccine Reminders", desc: "Get notified about upcoming vaccinations" },
                  { key: "healthAlerts", label: "Health Alerts", desc: "Immediate alerts for health issues" },
                  { key: "productionReports", label: "Production Reports", desc: "Daily and weekly production summaries" },
                  { key: "deliveryUpdates", label: "Delivery Updates", desc: "Track delivery status changes" },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between rounded-xl bg-muted/50 p-4"
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <button
                      onClick={() =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key as keyof typeof prev],
                        }))
                      }
                      className={`relative h-6 w-11 rounded-full transition-colors ${
                        notifications[item.key as keyof typeof notifications]
                          ? "bg-emerald-500"
                          : "bg-muted"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          notifications[item.key as keyof typeof notifications]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Theme</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { id: "light", label: "Light", icon: Sun },
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "system", label: "System", icon: Monitor },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTheme(item.id as typeof theme)}
                    className={`flex flex-col items-center gap-3 rounded-xl border-2 p-6 transition-all ${
                      theme === item.id
                        ? "border-emerald-500 bg-emerald-500/5"
                        : "border-border bg-card hover:border-muted-foreground"
                    }`}
                  >
                    <item.icon
                      className={`h-8 w-8 ${
                        theme === item.id ? "text-emerald-500" : "text-muted-foreground"
                      }`}
                    />
                    <span
                      className={`font-medium ${
                        theme === item.id ? "text-emerald-500" : "text-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Accent Color</h3>
              <div className="flex gap-3">
                {["emerald", "blue", "purple", "amber", "rose"].map((color) => (
                  <button
                    key={color}
                    className={`h-10 w-10 rounded-full transition-transform hover:scale-110 ${
                      color === "emerald"
                        ? "bg-emerald-500 ring-2 ring-emerald-500 ring-offset-2 ring-offset-background"
                        : color === "blue"
                          ? "bg-blue-500"
                          : color === "purple"
                            ? "bg-purple-500"
                            : color === "amber"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Display</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Compact Mode</p>
                    <p className="text-sm text-muted-foreground">Reduce spacing and padding</p>
                  </div>
                  <button className="relative h-6 w-11 rounded-full bg-muted transition-colors">
                    <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Animations</p>
                    <p className="text-sm text-muted-foreground">Enable smooth transitions</p>
                  </div>
                  <button className="relative h-6 w-11 rounded-full bg-emerald-500 transition-colors">
                    <span className="absolute left-6 top-1 h-4 w-4 rounded-full bg-white shadow" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )

      case "security":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Current Password</label>
                  <input
                    type="password"
                    placeholder="Enter current password"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">New Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full rounded-xl border border-border bg-background px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <button className="rounded-xl bg-emerald-500 px-6 py-2.5 font-medium text-white transition-colors hover:bg-emerald-600">
                  Update Password
                </button>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Two-Factor Authentication</h3>
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
                      <Key className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">2FA Status</p>
                      <p className="text-sm text-emerald-500">Enabled</p>
                    </div>
                  </div>
                  <button className="rounded-lg bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                    Configure
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Active Sessions</h3>
              <div className="space-y-3">
                {[
                  { device: "MacBook Pro", location: "Springfield, US", current: true },
                  { device: "iPhone 15", location: "Springfield, US", current: false },
                ].map((session, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl bg-muted/50 p-4"
                  >
                    <div>
                      <p className="font-medium text-foreground">{session.device}</p>
                      <p className="text-sm text-muted-foreground">{session.location}</p>
                    </div>
                    {session.current ? (
                      <span className="text-sm text-emerald-500">Current</span>
                    ) : (
                      <button className="text-sm text-red-500 hover:underline">Revoke</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "data":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Export Data</h3>
              <div className="space-y-3">
                {[
                  { label: "Animal Records", desc: "Export all animal data as CSV" },
                  { label: "Milk Production", desc: "Export production reports" },
                  { label: "Health Records", desc: "Export vaccination and health data" },
                  { label: "Financial Reports", desc: "Export orders and revenue data" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-border bg-card p-4"
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                      <Download className="h-4 w-4" />
                      Export
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground text-red-500 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Danger Zone
              </h3>
              <div className="space-y-3">
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Delete All Data</p>
                      <p className="text-sm text-muted-foreground">Permanently delete all farm data</p>
                    </div>
                    <button className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            Select a section to view settings
          </div>
        )
    }
  }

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
            Settings
          </motion.h1>
          <p className="mt-1 text-muted-foreground">
            Manage your account and farm preferences
          </p>
        </div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40"
        >
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          {saved ? "Saved!" : "Save Changes"}
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="rounded-2xl border border-border bg-card p-2">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
                  activeSection === section.id
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <section.icon className="h-5 w-5" />
                <span className="font-medium">{section.label}</span>
                {activeSection === section.id && (
                  <ChevronRight className="ml-auto h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3"
        >
          <div className="rounded-2xl border border-border bg-card p-6">
            {renderSection()}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
