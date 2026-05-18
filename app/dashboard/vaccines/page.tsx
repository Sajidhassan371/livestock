"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Syringe,
  Plus,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Download,
  Bell,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { mockVaccinationRecords, mockAnimals } from "@/lib/mock-data";

export default function VaccinesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Get upcoming vaccinations from animals
  const upcomingVaccinations = mockAnimals
    .filter((animal) => animal.nextVaccinationDate)
    .map((animal) => ({
      animalId: animal.id,
      animalName: animal.name,
      animalType: animal.type,
      nextDueDate: animal.nextVaccinationDate!,
      lastVaccinationDate: animal.lastVaccinationDate,
    }))
    .sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime());

  const filteredRecords = mockVaccinationRecords.filter((record) => {
    const matchesSearch =
      record.animalName.toLowerCase().includes(search.toLowerCase()) ||
      record.vaccineName.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const today = new Date();
  const dueSoon = upcomingVaccinations.filter((v) => {
    const dueDate = new Date(v.nextDueDate);
    const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilDue <= 7 && daysUntilDue >= 0;
  });

  const overdue = upcomingVaccinations.filter((v) => {
    const dueDate = new Date(v.nextDueDate);
    return dueDate < today;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Vaccination Management</h1>
          <p className="text-muted-foreground mt-1">
            Track and schedule vaccinations for your livestock.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="w-4 h-4" />
            Schedule Vaccine
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Syringe className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockVaccinationRecords.length}</p>
              <p className="text-sm text-muted-foreground">Total Records</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-xl p-5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockAnimals.filter(a => a.lastVaccinationDate).length}</p>
              <p className="text-sm text-muted-foreground">Vaccinated</p>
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
              <Clock className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{dueSoon.length}</p>
              <p className="text-sm text-muted-foreground">Due This Week</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card rounded-xl p-5 border-l-4 border-l-red-500"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{overdue.length}</p>
              <p className="text-sm text-muted-foreground">Overdue</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Alerts Section */}
      {(dueSoon.length > 0 || overdue.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-semibold text-foreground">Vaccination Alerts</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {overdue.length > 0 && (
              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                <h4 className="text-sm font-medium text-red-500 mb-3">Overdue Vaccinations</h4>
                <div className="space-y-2">
                  {overdue.slice(0, 3).map((item) => (
                    <Link
                      key={item.animalId}
                      href={`/dashboard/animals/${item.animalId}`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-red-500/5 transition-colors"
                    >
                      <span className="text-sm text-foreground">{item.animalName}</span>
                      <span className="text-xs text-red-500">Due: {item.nextDueDate}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {dueSoon.length > 0 && (
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                <h4 className="text-sm font-medium text-amber-500 mb-3">Due This Week</h4>
                <div className="space-y-2">
                  {dueSoon.slice(0, 3).map((item) => (
                    <Link
                      key={item.animalId}
                      href={`/dashboard/animals/${item.animalId}`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-amber-500/5 transition-colors"
                    >
                      <span className="text-sm text-foreground">{item.animalName}</span>
                      <span className="text-xs text-amber-500">Due: {item.nextDueDate}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass-card rounded-2xl p-4"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by animal or vaccine name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground transition-all"
            />
          </div>
        </div>
      </motion.div>

      {/* Vaccination Records */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Vaccination Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Animal</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Vaccine</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Date Given</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Next Due</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Veterinarian</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Batch #</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record, index) => (
                <motion.tr
                  key={record.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <Link href={`/dashboard/animals/${record.animalId}`} className="font-medium text-foreground hover:text-primary transition-colors">
                      {record.animalName}
                    </Link>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {record.vaccineName}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-foreground">{record.dateAdministered}</td>
                  <td className="py-4 px-6">
                    <span className="text-amber-500 font-medium">{record.nextDueDate}</span>
                  </td>
                  <td className="py-4 px-6 text-muted-foreground">{record.veterinarian}</td>
                  <td className="py-4 px-6 text-muted-foreground font-mono text-sm">{record.batchNumber}</td>
                  <td className="py-4 px-6">
                    <Button variant="ghost" size="sm" className="gap-1">
                      View <ChevronRight className="w-4 h-4" />
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Upcoming Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Upcoming Schedule</h3>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingVaccinations.slice(0, 6).map((item, index) => (
            <motion.div
              key={item.animalId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-foreground">{item.animalName}</span>
                <span className="text-xs capitalize px-2 py-1 rounded bg-primary/10 text-primary">
                  {item.animalType}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Next Due: <span className="text-amber-500 font-medium">{item.nextDueDate}</span>
              </p>
              {item.lastVaccinationDate && (
                <p className="text-xs text-muted-foreground mt-1">
                  Last: {item.lastVaccinationDate}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
