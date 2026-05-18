"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { WorkerRole } from "@/lib/types/database"

interface WorkerFormData {
  name: string
  phone?: string
  email?: string
  role: WorkerRole
  shift?: string
  salary?: number
  hire_date: string
}

export async function createWorker(data: WorkerFormData) {
  const supabase = await createClient()

  const { error } = await supabase.from("workers").insert({
    name: data.name,
    phone: data.phone || null,
    email: data.email || null,
    role: data.role,
    shift: data.shift || null,
    salary: data.salary || null,
    hire_date: data.hire_date,
    is_active: true,
  })

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/workers")
  revalidatePath("/dashboard")
  redirect("/dashboard/workers")
}

export async function updateWorker(id: string, data: WorkerFormData) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("workers")
    .update({
      name: data.name,
      phone: data.phone || null,
      email: data.email || null,
      role: data.role,
      shift: data.shift || null,
      salary: data.salary || null,
      hire_date: data.hire_date,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/workers")
  revalidatePath(`/dashboard/workers/${id}`)
  redirect("/dashboard/workers")
}

export async function deleteWorker(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("workers")
    .update({ is_active: false, updated_at: new Date().toISOString() })
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/workers")
  revalidatePath("/dashboard")
}
