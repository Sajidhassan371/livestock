"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  delay?: number;
}

export function StatCard({ 
  title, 
  value, 
  change, 
  changeType = "neutral", 
  icon: Icon,
  iconColor = "text-primary",
  delay = 0 
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card rounded-2xl p-6 card-hover"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${
              changeType === "positive" ? "text-emerald-500" : 
              changeType === "negative" ? "text-red-500" : "text-muted-foreground"
            }`}>
              {change}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center ${iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
  delay?: number;
}

export function ChartCard({ title, subtitle, children, action, delay = 0 }: ChartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  );
}

interface InsightCardProps {
  type: "health" | "production" | "feeding" | "revenue" | "alert";
  title: string;
  description: string;
  severity: "low" | "medium" | "high";
  actionRequired?: boolean;
  suggestedAction?: string;
  delay?: number;
}

export function InsightCard({ 
  type, 
  title, 
  description, 
  severity, 
  actionRequired,
  suggestedAction,
  delay = 0 
}: InsightCardProps) {
  const severityColors = {
    low: "border-l-emerald-500 bg-emerald-500/5",
    medium: "border-l-amber-500 bg-amber-500/5",
    high: "border-l-red-500 bg-red-500/5"
  };

  const typeIcons = {
    health: "🩺",
    production: "📈",
    feeding: "🌾",
    revenue: "💰",
    alert: "⚠️"
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className={`p-4 rounded-xl border-l-4 ${severityColors[severity]}`}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl">{typeIcons[type]}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-foreground">{title}</h4>
            {actionRequired && (
              <span className="px-2 py-0.5 bg-red-500/20 text-red-500 text-xs rounded-full font-medium">
                Action Required
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
          {suggestedAction && (
            <p className="text-sm text-primary mt-2 font-medium">
              Suggested: {suggestedAction}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface ActivityItemProps {
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
  iconBg?: string;
}

export function ActivityItem({ title, description, time, icon: Icon, iconBg = "bg-primary/10" }: ActivityItemProps) {
  return (
    <div className="flex items-start gap-4 py-3">
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{title}</p>
        <p className="text-sm text-muted-foreground truncate">{description}</p>
      </div>
      <span className="text-xs text-muted-foreground flex-shrink-0">{time}</span>
    </div>
  );
}

interface QuickActionProps {
  title: string;
  icon: LucideIcon;
  onClick?: () => void;
  href?: string;
}

export function QuickAction({ title, icon: Icon, onClick, href }: QuickActionProps) {
  const Component = href ? "a" : "button";
  
  return (
    <Component
      href={href}
      onClick={onClick}
      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all group"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <span className="text-sm font-medium text-foreground">{title}</span>
    </Component>
  );
}
