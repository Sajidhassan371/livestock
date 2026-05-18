"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Edit,
  Trash2,
  QrCode,
  Milk,
  Syringe,
  Pill,
  Calendar,
  Weight,
  Heart,
  Clock,
  DollarSign,
  AlertTriangle,
  Download,
  Share2
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { mockAnimals, mockMilkRecords, mockVaccinationRecords, mockMedicineRecords } from "@/lib/mock-data";

export default function AnimalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"overview" | "milk" | "health" | "history">("overview");
  
  const animal = mockAnimals.find((a) => a.id === id);
  
  if (!animal) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold text-foreground mb-2">Animal Not Found</h1>
        <p className="text-muted-foreground mb-4">The animal you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/dashboard/animals">
          <Button>Back to Animals</Button>
        </Link>
      </div>
    );
  }

  const animalMilkRecords = mockMilkRecords.filter((r) => r.animalId === animal.id);
  const animalVaccinations = mockVaccinationRecords.filter((r) => r.animalId === animal.id);
  const animalMedicines = mockMedicineRecords.filter((r) => r.animalId === animal.id);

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

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "milk", label: "Milk Records" },
    { id: "health", label: "Health" },
    { id: "history", label: "History" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <Link href="/dashboard/animals">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{getTypeIcon(animal.type)}</span>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">{animal.name}</h1>
                <p className="text-muted-foreground">{animal.tagId} • {animal.breed}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <QrCode className="w-4 h-4" />
            Show QR
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Link href={`/dashboard/animals/${animal.id}/edit`}>
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Health Status</p>
              <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-medium border ${getHealthColor(animal.healthStatus)}`}>
                {animal.healthStatus}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-xl p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Milk className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Daily Milk</p>
              <p className="text-xl font-bold text-foreground">
                {animal.milkProducing ? `${animal.dailyMilkYield}L` : "N/A"}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Weight className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Weight</p>
              <p className="text-xl font-bold text-foreground">{animal.weight} kg</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card rounded-xl p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Age</p>
              <p className="text-xl font-bold text-foreground">{animal.age} years</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-6 py-4 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Basic Information</h3>
                <div className="space-y-4">
                  {[
                    { label: "Animal ID", value: animal.id },
                    { label: "Tag ID", value: animal.tagId },
                    { label: "Name", value: animal.name },
                    { label: "Type", value: animal.type },
                    { label: "Breed", value: animal.breed },
                    { label: "Gender", value: animal.gender },
                    { label: "Birth Date", value: animal.birthDate },
                    { label: "Purchase Date", value: animal.purchaseDate },
                    { label: "Purchase Price", value: `$${animal.purchasePrice.toLocaleString()}` },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-foreground capitalize">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Health & Production */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Health & Production</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Health Status</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getHealthColor(animal.healthStatus)}`}>
                      {animal.healthStatus}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Milk Producing</span>
                    <span className={`font-medium ${animal.milkProducing ? "text-emerald-500" : "text-muted-foreground"}`}>
                      {animal.milkProducing ? "Yes" : "No"}
                    </span>
                  </div>
                  {animal.milkProducing && (
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Daily Yield</span>
                      <span className="font-medium text-primary">{animal.dailyMilkYield}L</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Pregnant</span>
                    <span className={`font-medium ${animal.isPregnant ? "text-pink-500" : "text-muted-foreground"}`}>
                      {animal.isPregnant ? "Yes" : "No"}
                    </span>
                  </div>
                  {animal.isPregnant && animal.pregnancyDueDate && (
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Due Date</span>
                      <span className="font-medium text-foreground">{animal.pregnancyDueDate}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Last Vaccination</span>
                    <span className="font-medium text-foreground">{animal.lastVaccinationDate || "N/A"}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground">Next Vaccination</span>
                    <span className="font-medium text-amber-500">{animal.nextVaccinationDate || "N/A"}</span>
                  </div>
                </div>

                {/* Notes */}
                {animal.notes && (
                  <div className="mt-6 p-4 rounded-xl bg-muted/50">
                    <h4 className="text-sm font-medium text-foreground mb-2">Notes</h4>
                    <p className="text-sm text-muted-foreground">{animal.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "milk" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Milk Production Records</h3>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add Record
                </Button>
              </div>
              {animalMilkRecords.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Session</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Quantity</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Quality</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Fat %</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Recorded By</th>
                      </tr>
                    </thead>
                    <tbody>
                      {animalMilkRecords.map((record) => (
                        <tr key={record.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                          <td className="py-3 px-4 text-foreground">{record.date}</td>
                          <td className="py-3 px-4 capitalize text-foreground">{record.session}</td>
                          <td className="py-3 px-4 text-primary font-medium">{record.quantity}L</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 text-xs font-medium">
                              Grade {record.quality}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-foreground">{record.fat}%</td>
                          <td className="py-3 px-4 text-muted-foreground">{record.recordedBy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Milk className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">No milk records found</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "health" && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Vaccinations */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Syringe className="w-5 h-5 text-primary" />
                    Vaccinations
                  </h3>
                </div>
                {animalVaccinations.length > 0 ? (
                  <div className="space-y-3">
                    {animalVaccinations.map((vac) => (
                      <div key={vac.id} className="p-4 rounded-xl bg-muted/50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-foreground">{vac.vaccineName}</span>
                          <span className="text-xs text-muted-foreground">{vac.dateAdministered}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <p>Next Due: {vac.nextDueDate}</p>
                          <p>Vet: {vac.veterinarian}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No vaccination records</div>
                )}
              </div>

              {/* Medicines */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Pill className="w-5 h-5 text-primary" />
                    Medicine Records
                  </h3>
                </div>
                {animalMedicines.length > 0 ? (
                  <div className="space-y-3">
                    {animalMedicines.map((med) => (
                      <div key={med.id} className="p-4 rounded-xl bg-muted/50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-foreground">{med.medicineName}</span>
                          <span className="text-xs px-2 py-1 rounded bg-amber-500/10 text-amber-500">{med.condition}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <p>Dosage: {med.dosage} - {med.frequency}</p>
                          <p>Duration: {med.startDate} to {med.endDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No medicine records</div>
                )}
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">Activity history will be available soon</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Plus(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
