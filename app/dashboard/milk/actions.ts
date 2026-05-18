"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

interface MilkFormData {
  animal_id: string
  production_date: string
  morning_yield: number
  evening_yield: number
  quality_grade?: string
  notes?: string
}

export async function createMilkRecord(data: MilkFormData) {
  const supabase = await createClient()

  const { error } = await supabase.from("milk_production").insert({
    animal_id: data.animal_id,
    production_date: data.production_date,
    morning_yield: data.morning_yield,
    evening_yield: data.evening_yield,
    quality_grade: data.quality_grade || null,
    notes: data.notes || null,
  })

  if (error) {
    if (error.code === "23505") {
      throw new Error("A record for this animal on this date already exists")
    }
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/milk")
  revalidatePath("/dashboard")
  redirect("/dashboard/milk")
}

export async function updateMilkRecord(id: string, data: MilkFormData) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("milk_production")
    .update({
      animal_id: data.animal_id,
      production_date: data.production_date,
      morning_yield: data.morning_yield,
      evening_yield: data.evening_yield,
      quality_grade: data.quality_grade || null,
      notes: data.notes || null,
    })
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/milk")
  revalidatePath("/dashboard")
  redirect("/dashboard/milk")
}

export async function deleteMilkRecord(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("milk_production")
    .delete()
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/milk")
  revalidatePath("/dashboard")
}
