"use client";

import { motion } from "framer-motion";
import {
  Beef,
  Milk,
  Heart,
  Syringe,
  Users,
  Truck,
  ShoppingCart,
  TrendingUp,
  CalendarCheck,
  AlertTriangle,
  Plus,
  ArrowUpRight,
  Bot,
  Clock,
  DollarSign
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatCard, ChartCard, InsightCard, ActivityItem, QuickAction } from "@/components/dashboard/cards";
import { MilkProductionChart, RevenueChart, AnimalDistributionChart, HealthStatusChart } from "@/components/dashboard/charts";
import { useAuth } from "@/components/providers/auth-provider";
import {
  mockDashboardStats,
  mockAIInsights,
  milkProductionChartData,
  revenueChartData,
  animalDistributionData,
  healthStatusData,
  mockNotifications
} from "@/lib/mock-data";

export default function DashboardPage() {
  const { user } = useAuth();
  const stats = mockDashboardStats;
  const insights = mockAIInsights;

  const quickActions = [
    { title: "Add Animal", icon: Plus, href: "/dashboard/animals/new" },
    { title: "Record Milk", icon: Milk, href: "/dashboard/milk/record" },
    { title: "Schedule Vaccine", icon: Syringe, href: "/dashboard/vaccines/schedule" },
    { title: "New Order", icon: ShoppingCart, href: "/dashboard/orders/new" },
  ];

  const recentActivities = [
    { title: "Milk recorded for Bella", description: "28L collected today", time: "5 min ago", icon: Milk },
    { title: "Vaccination completed", description: "Thunder received FMD vaccine", time: "1 hour ago", icon: Syringe },
    { title: "New order received", description: "City Hospital - 200L", time: "2 hours ago", icon: ShoppingCart },
    { title: "Delivery completed", description: "Green Valley Restaurant", time: "3 hours ago", icon: Truck },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            Welcome back, {user?.name?.split(" ")[0] || "Farmer"}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening on your farm today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <CalendarCheck className="w-4 h-4" />
            May 18, 2024
          </Button>
          <Link href="/dashboard/animals/new">
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Plus className="w-4 h-4" />
              Add Animal
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Animals"
          value={stats.totalAnimals}
          change="+3 this month"
          changeType="positive"
          icon={Beef}
          delay={0.1}
        />
        <StatCard
          title="Daily Milk"
          value={`${stats.dailyMilkProduction}L`}
          change="+8% vs last week"
          changeType="positive"
          icon={Milk}
          delay={0.2}
        />
        <StatCard
          title="Healthy Animals"
          value={`${((stats.healthyAnimals / stats.totalAnimals) * 100).toFixed(0)}%`}
          change={`${stats.sickAnimals} need attention`}
          changeType={stats.sickAnimals > 0 ? "negative" : "positive"}
          icon={Heart}
          delay={0.3}
        />
        <StatCard
          title="Monthly Revenue"
          value={`$${(stats.monthlyRevenue / 1000).toFixed(0)}k`}
          change="+15% vs last month"
          changeType="positive"
          icon={DollarSign}
          delay={0.4}
        />
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link key={action.title} href={action.href}>
              <QuickAction title={action.title} icon={action.icon} />
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Main Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Milk Production Chart */}
        <ChartCard
          title="Milk Production"
          subtitle="Last 7 days by animal type"
          delay={0.3}
          action={
            <Link href="/dashboard/milk">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          }
        >
          <MilkProductionChart data={milkProductionChartData} />
        </ChartCard>

        {/* Revenue Chart */}
        <ChartCard
          title="Revenue Overview"
          subtitle="Monthly revenue trends"
          delay={0.4}
          action={
            <Link href="/dashboard/analytics">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          }
        >
          <RevenueChart data={revenueChartData} />
        </ChartCard>
      </div>

      {/* Secondary Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Animal Distribution */}
        <ChartCard
          title="Animal Distribution"
          subtitle="By type"
          delay={0.5}
        >
          <AnimalDistributionChart data={animalDistributionData} />
        </ChartCard>

        {/* Health Status */}
        <ChartCard
          title="Health Status"
          subtitle="Current overview"
          delay={0.6}
        >
          <HealthStatusChart data={healthStatusData} />
        </ChartCard>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Farm Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Cows</span>
              <span className="font-semibold text-foreground">{stats.totalCows}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Buffaloes</span>
              <span className="font-semibold text-foreground">{stats.totalBuffaloes}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Goats</span>
              <span className="font-semibold text-foreground">{stats.totalGoats}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Sheep</span>
              <span className="font-semibold text-foreground">{stats.totalSheep}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Milk Producing</span>
              <span className="font-semibold text-primary">{stats.milkProducingAnimals}</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-muted-foreground">Pregnant</span>
              <span className="font-semibold text-amber-500">{stats.pregnantAnimals}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Insights & Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* AI Insights Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">AI Insights</h3>
                <p className="text-sm text-muted-foreground">Smart recommendations</p>
              </div>
            </div>
            <Link href="/dashboard/ai-assistant">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {insights.slice(0, 3).map((insight, index) => (
              <InsightCard
                key={insight.id}
                type={insight.type}
                title={insight.title}
                description={insight.description}
                severity={insight.severity}
                actionRequired={insight.actionRequired}
                suggestedAction={insight.suggestedAction}
                delay={0.9 + index * 0.1}
              />
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
                <p className="text-sm text-muted-foreground">Latest updates</p>
              </div>
            </div>
          </div>
          <div className="divide-y divide-border">
            {recentActivities.map((activity, index) => (
              <ActivityItem
                key={index}
                title={activity.title}
                description={activity.description}
                time={activity.time}
                icon={activity.icon}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Alerts Section */}
      {mockNotifications.filter(n => !n.read).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="glass-card rounded-2xl p-6 border-l-4 border-l-amber-500"
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-semibold text-foreground">Pending Alerts</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockNotifications.filter(n => !n.read).slice(0, 3).map((notification) => (
              <Link
                key={notification.id}
                href={notification.actionUrl || "#"}
                className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <p className="font-medium text-foreground mb-1">{notification.title}</p>
                <p className="text-sm text-muted-foreground">{notification.message}</p>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
