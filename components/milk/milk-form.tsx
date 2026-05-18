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
import { createMilkRecord, updateMilkRecord } from "@/app/dashboard/milk/actions"
import type { Animal, MilkProduction } from "@/lib/types/database"
import { Spinner } from "@/components/ui/spinner"

interface MilkFormProps {
  animals: Pick<Animal, 'id' | 'tag_number' | 'name' | 'animal_type'>[]
  record?: MilkProduction
}

export function MilkForm({ animals, record }: MilkFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const today = new Date().toISOString().split("T")[0]

  const [formData, setFormData] = useState({
    animal_id: record?.animal_id || "",
    production_date: record?.production_date || today,
    morning_yield: record?.morning_yield?.toString() || "0",
    evening_yield: record?.evening_yield?.toString() || "0",
    quality_grade: record?.quality_grade || "",
    notes: record?.notes || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!formData.animal_id) {
      setError("Please select an animal")
      return
    }

    startTransition(async () => {
      try {
        const data = {
          ...formData,
          morning_yield: Number(formData.morning_yield),
          evening_yield: Number(formData.evening_yield),
        }

        if (record) {
          await updateMilkRecord(record.id, data)
        } else {
          await createMilkRecord(data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong")
      }
    })
  }

  const totalYield = Number(formData.morning_yield) + Number(formData.evening_yield)

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle>{record ? "Edit Production Record" : "Record Milk Production"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="animal_id">Animal *</FieldLabel>
                <Select
                  value={formData.animal_id}
                  onValueChange={(value) =>
                    setFormData({ ...formData, animal_id: value })
                  }
                >
                  <SelectTrigger className="bg-secondary">
                    <SelectValue placeholder="Select an animal" />
                  </SelectTrigger>
                  <SelectContent>
                    {animals.map((animal) => (
                      <SelectItem key={animal.id} value={animal.id}>
                        {animal.tag_number} - {animal.name || animal.animal_type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="production_date">Date *</FieldLabel>
                <Input
                  id="production_date"
                  type="date"
                  value={formData.production_date}
                  onChange={(e) =>
                    setFormData({ ...formData, production_date: e.target.value })
                  }
                  max={today}
                  required
                  className="bg-secondary"
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="morning_yield">Morning Yield (L)</FieldLabel>
                <Input
                  id="morning_yield"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.morning_yield}
                  onChange={(e) =>
                    setFormData({ ...formData, morning_yield: e.target.value })
                  }
                  className="bg-secondary"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="evening_yield">Evening Yield (L)</FieldLabel>
                <Input
                  id="evening_yield"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.evening_yield}
                  onChange={(e) =>
                    setFormData({ ...formData, evening_yield: e.target.value })
                  }
                  className="bg-secondary"
                />
              </Field>

              <Field>
                <FieldLabel>Total Yield</FieldLabel>
                <div className="flex h-10 items-center rounded-md border border-border bg-secondary px-3 text-lg font-bold text-primary">
                  {totalYield.toFixed(1)}L
                </div>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="quality_grade">Quality Grade</FieldLabel>
              <Select
                value={formData.quality_grade}
                onValueChange={(value) =>
                  setFormData({ ...formData, quality_grade: value })
                }
              >
                <SelectTrigger className="bg-secondary">
                  <SelectValue placeholder="Select quality grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Grade A - Excellent</SelectItem>
                  <SelectItem value="B">Grade B - Good</SelectItem>
                  <SelectItem value="C">Grade C - Average</SelectItem>
                  <SelectItem value="D">Grade D - Below Average</SelectItem>
                </SelectContent>
              </Select>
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
                    {record ? "Updating..." : "Recording..."}
                  </>
                ) : record ? (
                  "Update Record"
                ) : (
                  "Record Production"
                )}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
