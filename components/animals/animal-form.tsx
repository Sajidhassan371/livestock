"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { createAnimal, updateAnimal } from "@/app/dashboard/animals/actions"
import type { Animal, AnimalType, HealthStatus } from "@/lib/types/database"
import { Spinner } from "@/components/ui/spinner"

interface AnimalFormProps {
  animal?: Animal
}

export function AnimalForm({ animal }: AnimalFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    tag_number: animal?.tag_number || "",
    name: animal?.name || "",
    animal_type: (animal?.animal_type || "cow") as AnimalType,
    age_months: animal?.age_months || 0,
    health_status: (animal?.health_status || "healthy") as HealthStatus,
    weight_kg: animal?.weight_kg || "",
    purchase_date: animal?.purchase_date || "",
    notes: animal?.notes || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    startTransition(async () => {
      try {
        const data = {
          ...formData,
          age_months: Number(formData.age_months),
          weight_kg: formData.weight_kg ? Number(formData.weight_kg) : undefined,
          purchase_date: formData.purchase_date || undefined,
        }

        if (animal) {
          await updateAnimal(animal.id, data)
        } else {
          await createAnimal(data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong")
      }
    })
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle>{animal ? "Edit Animal" : "Add New Animal"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="tag_number">Tag Number *</FieldLabel>
                <Input
                  id="tag_number"
                  value={formData.tag_number}
                  onChange={(e) =>
                    setFormData({ ...formData, tag_number: e.target.value })
                  }
                  placeholder="e.g., COW-001"
                  required
                  className="bg-secondary"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Lakshmi"
                  className="bg-secondary"
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="animal_type">Animal Type *</FieldLabel>
                <Select
                  value={formData.animal_type}
                  onValueChange={(value) =>
                    setFormData({ ...formData, animal_type: value as AnimalType })
                  }
                >
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cow">Cow</SelectItem>
                    <SelectItem value="buffalo">Buffalo</SelectItem>
                    <SelectItem value="goat">Goat</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="health_status">Health Status *</FieldLabel>
                <Select
                  value={formData.health_status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, health_status: value as HealthStatus })
                  }
                >
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="healthy">Healthy</SelectItem>
                    <SelectItem value="sick">Sick</SelectItem>
                    <SelectItem value="recovering">Recovering</SelectItem>
                    <SelectItem value="quarantine">Quarantine</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="age_months">Age (Months) *</FieldLabel>
                <Input
                  id="age_months"
                  type="number"
                  min="0"
                  value={formData.age_months}
                  onChange={(e) =>
                    setFormData({ ...formData, age_months: parseInt(e.target.value) || 0 })
                  }
                  required
                  className="bg-secondary"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="weight_kg">Weight (kg)</FieldLabel>
                <Input
                  id="weight_kg"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.weight_kg}
                  onChange={(e) =>
                    setFormData({ ...formData, weight_kg: e.target.value })
                  }
                  placeholder="e.g., 450"
                  className="bg-secondary"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="purchase_date">Purchase Date</FieldLabel>
              <Input
                id="purchase_date"
                type="date"
                value={formData.purchase_date}
                onChange={(e) =>
                  setFormData({ ...formData, purchase_date: e.target.value })
                }
                className="bg-secondary"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="notes">Notes</FieldLabel>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Any additional notes..."
                rows={3}
                className="bg-secondary"
              />
            </Field>

            {error && (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isPending ? (
                  <>
                    <Spinner className="mr-2" />
                    {animal ? "Updating..." : "Creating..."}
                  </>
                ) : animal ? (
                  "Update Animal"
                ) : (
                  "Add Animal"
                )}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
