"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Plus,
  Grid,
  List,
  Beef,
  Heart,
  Milk,
  QrCode,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Download,
  SlidersHorizontal
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { mockAnimals } from "@/lib/mock-data";
import { Animal } from "@/lib/types";

const animalTypes = ["all", "cow", "buffalo", "goat", "sheep"];
const healthStatuses = ["all", "healthy", "sick", "recovering", "critical"];

export default function AnimalsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [healthFilter, setHealthFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredAnimals = mockAnimals.filter((animal) => {
    const matchesSearch =
      animal.name.toLowerCase().includes(search.toLowerCase()) ||
      animal.tagId.toLowerCase().includes(search.toLowerCase()) ||
      animal.breed.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || animal.type === typeFilter;
    const matchesHealth = healthFilter === "all" || animal.healthStatus === healthFilter;
    return matchesSearch && matchesType && matchesHealth;
  });

  const getHealthColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "sick":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "recovering":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "critical":
        return "bg-red-600/10 text-red-600 border-red-600/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "cow":
        return "🐄";
      case "buffalo":
        return "🐃";
      case "goat":
        return "🐐";
      case "sheep":
        return "🐑";
      default:
        return "🐄";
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
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Animal Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all your livestock in one place.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Link href="/dashboard/animals/new">
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Plus className="w-4 h-4" />
              Add Animal
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Filters Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-4"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, tag, or breed..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground transition-all"
            />
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-muted border border-border text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            >
              {animalTypes.map((type) => (
                <option key={type} value={type}>
                  {type === "all" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Health Filter */}
          <div className="flex items-center gap-2">
            <select
              value={healthFilter}
              onChange={(e) => setHealthFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-muted border border-border text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            >
              {healthStatuses.map((status) => (
                <option key={status} value={status}>
                  {status === "all" ? "All Health" : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-muted rounded-xl p-1">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg transition-all ${
                view === "grid" ? "bg-background shadow-sm" : "hover:bg-background/50"
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg transition-all ${
                view === "list" ? "bg-background shadow-sm" : "hover:bg-background/50"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Animals", value: mockAnimals.length, color: "text-primary" },
          { label: "Cows", value: mockAnimals.filter((a) => a.type === "cow").length },
          { label: "Buffaloes", value: mockAnimals.filter((a) => a.type === "buffalo").length },
          { label: "Goats", value: mockAnimals.filter((a) => a.type === "goat").length },
          { label: "Sheep", value: mockAnimals.filter((a) => a.type === "sheep").length },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="glass-card rounded-xl p-4 text-center"
          >
            <p className={`text-2xl font-bold ${stat.color || "text-foreground"}`}>{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Animals Grid/List */}
      <AnimatePresence mode="wait">
        {view === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filteredAnimals.map((animal, index) => (
              <AnimalCard key={animal.id} animal={animal} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Animal</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Type</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Breed</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Health</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Milk/Day</th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAnimals.map((animal, index) => (
                    <motion.tr
                      key={animal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl">
                            {getTypeIcon(animal.type)}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{animal.name}</p>
                            <p className="text-xs text-muted-foreground">{animal.tagId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 capitalize text-foreground">{animal.type}</td>
                      <td className="py-4 px-6 text-foreground">{animal.breed}</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getHealthColor(animal.healthStatus)}`}>
                          {animal.healthStatus}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-foreground">
                        {animal.milkProducing ? `${animal.dailyMilkYield}L` : "-"}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Link href={`/dashboard/animals/${animal.id}`}>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Link href={`/dashboard/animals/${animal.id}/edit`}>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredAnimals.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-2xl p-12 text-center"
        >
          <Beef className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No animals found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search or filters to find what you&apos;re looking for.
          </p>
          <Link href="/dashboard/animals/new">
            <Button className="bg-primary hover:bg-primary/90">Add New Animal</Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}

function AnimalCard({ animal, index }: { animal: Animal; index: number }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const getHealthColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "sick":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      case "recovering":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "critical":
        return "bg-red-600/10 text-red-600 border-red-600/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "cow":
        return "🐄";
      case "buffalo":
        return "🐃";
      case "goat":
        return "🐐";
      case "sheep":
        return "🐑";
      default:
        return "🐄";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card rounded-2xl overflow-hidden card-hover group"
    >
      {/* Header with type icon */}
      <div className="relative h-32 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
        <span className="text-6xl opacity-80 group-hover:scale-110 transition-transform">
          {getTypeIcon(animal.type)}
        </span>
        
        {/* Menu button */}
        <div className="absolute top-3 right-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg bg-background/50 backdrop-blur-sm hover:bg-background transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-foreground" />
          </button>
          
          {menuOpen && (
            <div className="absolute top-full right-0 mt-1 w-40 bg-popover border border-border rounded-xl shadow-xl overflow-hidden z-10">
              <Link
                href={`/dashboard/animals/${animal.id}`}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-muted transition-colors text-sm"
              >
                <Eye className="w-4 h-4" /> View Details
              </Link>
              <Link
                href={`/dashboard/animals/${animal.id}/edit`}
                className="flex items-center gap-2 px-4 py-2.5 hover:bg-muted transition-colors text-sm"
              >
                <Edit className="w-4 h-4" /> Edit
              </Link>
              <button className="flex items-center gap-2 px-4 py-2.5 hover:bg-muted transition-colors text-sm w-full text-left">
                <QrCode className="w-4 h-4" /> Show QR
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 hover:bg-red-500/10 text-red-500 transition-colors text-sm w-full text-left">
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          )}
        </div>

        {/* Status badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2 py-1 rounded-lg text-xs font-medium border backdrop-blur-sm ${getHealthColor(animal.healthStatus)}`}>
            {animal.healthStatus}
          </span>
          {animal.isPregnant && (
            <span className="px-2 py-1 rounded-lg text-xs font-medium bg-pink-500/10 text-pink-500 border border-pink-500/20 backdrop-blur-sm">
              Pregnant
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{animal.name}</h3>
            <p className="text-sm text-muted-foreground">{animal.tagId}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Breed</span>
            <span className="text-foreground font-medium">{animal.breed}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Age</span>
            <span className="text-foreground font-medium">{animal.age} years</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Weight</span>
            <span className="text-foreground font-medium">{animal.weight} kg</span>
          </div>
          {animal.milkProducing && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Daily Milk</span>
              <span className="text-primary font-medium flex items-center gap-1">
                <Milk className="w-4 h-4" />
                {animal.dailyMilkYield}L
              </span>
            </div>
          )}
        </div>

        <Link
          href={`/dashboard/animals/${animal.id}`}
          className="block mt-4 pt-4 border-t border-border"
        >
          <Button variant="outline" className="w-full gap-2 group-hover:border-primary group-hover:text-primary transition-colors">
            <Eye className="w-4 h-4" />
            View Details
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
