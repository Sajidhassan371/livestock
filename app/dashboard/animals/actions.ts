"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { AnimalType, HealthStatus } from "@/lib/types/database"

interface AnimalFormData {
  tag_number: string
  name?: string
  animal_type: AnimalType
  age_months: number
  health_status: HealthStatus
  weight_kg?: number
  purchase_date?: string
  notes?: string
}

export async function createAnimal(data: AnimalFormData) {
  const supabase = await createClient()

  const { error } = await supabase.from("animals").insert({
    tag_number: data.tag_number,
    name: data.name || null,
    animal_type: data.animal_type,
    age_months: data.age_months,
    health_status: data.health_status,
    weight_kg: data.weight_kg || null,
    purchase_date: data.purchase_date || null,
    notes: data.notes || null,
    is_active: true,
  })

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/animals")
  redirect("/dashboard/animals")
}

export async function updateAnimal(id: string, data: AnimalFormData) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("animals")
    .update({
      tag_number: data.tag_number,
      name: data.name || null,
      animal_type: data.animal_type,
      age_months: data.age_months,
      health_status: data.health_status,
      weight_kg: data.weight_kg || null,
      purchase_date: data.purchase_date || null,
      notes: data.notes || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/animals")
  revalidatePath(`/dashboard/animals/${id}`)
  redirect("/dashboard/animals")
}

export async function deleteAnimal(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("animals")
    .update({ is_active: false, updated_at: new Date().toISOString() })
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/animals")
}
