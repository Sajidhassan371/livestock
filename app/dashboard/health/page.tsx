"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Activity,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Search,
  Filter,
  Plus,
  FileText,
  Stethoscope
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { mockAnimals, mockMedicineRecords } from "@/lib/mock-data";
import { HealthStatusChart } from "@/components/dashboard/charts";

export default function HealthPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const healthyAnimals = mockAnimals.filter((a) => a.healthStatus === "healthy");
  const sickAnimals = mockAnimals.filter((a) => a.healthStatus === "sick");
  const recoveringAnimals = mockAnimals.filter((a) => a.healthStatus === "recovering");
  const criticalAnimals = mockAnimals.filter((a) => a.healthStatus === "critical");

  const filteredAnimals = mockAnimals.filter((animal) => {
    const matchesSearch =
      animal.name.toLowerCase().includes(search.toLowerCase()) ||
      animal.tagId.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || animal.healthStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const healthStatusData = [
    { name: "Healthy", value: healthyAnimals.length, color: "#10b981" },
    { name: "Sick", value: sickAnimals.length, color: "#ef4444" },
    { name: "Recovering", value: recoveringAnimals.length, color: "#f59e0b" },
  ];

  const getHealthColor = (status: string) => {
    switch (status) {
      case "healthy": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "sick": return "bg-red-500/10 text-red-500 border-red-500/20";
      case "recovering": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "critical": return "bg-red-600/10 text-red-600 border-red-600/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "cow": return "🐄";
      case "buffalo": return "🐃";
      case "goat": return "🐐";
      case "sheep": return "🐑";
      default: return "🐄";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Health Monitoring</h1>
          <p className="text-muted-foreground mt-1">
            Monitor and track the health of your livestock.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <FileText className="w-4 h-4" />
            Generate Report
          </Button>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="w-4 h-4" />
            Add Health Record
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{healthyAnimals.length}</p>
              <p className="text-sm text-muted-foreground">Healthy</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-xl p-5 border-l-4 border-l-red-500"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{sickAnimals.length}</p>
              <p className="text-sm text-muted-foreground">Sick</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-5 border-l-4 border-l-amber-500"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <Activity className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{recoveringAnimals.length}</p>
              <p className="text-sm text-muted-foreground">Recovering</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {((healthyAnimals.length / mockAnimals.length) * 100).toFixed(0)}%
              </p>
              <p className="text-sm text-muted-foreground">Health Rate</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Health Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Health Distribution</h3>
          <HealthStatusChart data={healthStatusData} />
        </motion.div>

        {/* Animals Needing Attention */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-red-500" />
              Animals Needing Attention
            </h3>
          </div>
          
          {sickAnimals.length > 0 || recoveringAnimals.length > 0 ? (
            <div className="space-y-3">
              {[...sickAnimals, ...recoveringAnimals].map((animal, index) => (
                <motion.div
                  key={animal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{getTypeIcon(animal.type)}</span>
                    <div>
                      <Link 
                        href={`/dashboard/animals/${animal.id}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {animal.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">{animal.tagId} • {animal.breed}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getHealthColor(animal.healthStatus)}`}>
                      {animal.healthStatus}
                    </span>
                    <Link href={`/dashboard/animals/${animal.id}`}>
                      <Button variant="outline" size="sm">View Details</Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 mx-auto text-emerald-500 mb-3" />
              <p className="text-foreground font-medium">All animals are healthy!</p>
              <p className="text-sm text-muted-foreground">No animals currently need attention</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="glass-card rounded-2xl p-4"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search animals..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground transition-all"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-muted border border-border text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          >
            <option value="all">All Status</option>
            <option value="healthy">Healthy</option>
            <option value="sick">Sick</option>
            <option value="recovering">Recovering</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </motion.div>

      {/* All Animals Health Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">All Animals Health Status</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Animal</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Type</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Last Checkup</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Notes</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnimals.map((animal, index) => (
                <motion.tr
                  key={animal.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.03 }}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{getTypeIcon(animal.type)}</span>
                      <div>
                        <Link 
                          href={`/dashboard/animals/${animal.id}`}
                          className="font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {animal.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">{animal.tagId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 capitalize text-foreground">{animal.type}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getHealthColor(animal.healthStatus)}`}>
                      {animal.healthStatus}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-muted-foreground">{animal.lastVaccinationDate || "-"}</td>
                  <td className="py-4 px-6 text-muted-foreground text-sm max-w-xs truncate">
                    {animal.notes || "-"}
                  </td>
                  <td className="py-4 px-6">
                    <Link href={`/dashboard/animals/${animal.id}`}>
                      <Button variant="ghost" size="sm">View</Button>
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Active Treatments */}
      {mockMedicineRecords.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Active Treatments</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {mockMedicineRecords.map((record, index) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + index * 0.05 }}
                className="p-4 rounded-xl bg-muted/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{record.animalName}</span>
                  <span className="text-xs px-2 py-1 rounded bg-amber-500/10 text-amber-500">
                    {record.condition}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-primary font-medium">{record.medicineName}</span> - {record.dosage}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {record.frequency} • Until {record.endDate}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
