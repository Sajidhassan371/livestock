"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { OrderStatus, PaymentStatus } from "@/lib/types/database"

interface OrderFormData {
  customer_name: string
  quantity_liters: number
  unit_price: number
  order_status: OrderStatus
  delivery_date?: string
  delivery_address?: string
  notes?: string
}

function generateOrderNumber() {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, "0")
  const day = date.getDate().toString().padStart(2, "0")
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `ORD-${year}${month}${day}-${random}`
}

export async function createOrder(data: OrderFormData) {
  const supabase = await createClient()

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      order_number: generateOrderNumber(),
      customer_name: data.customer_name || null,
      quantity_liters: data.quantity_liters,
      unit_price: data.unit_price,
      order_status: data.order_status,
      delivery_date: data.delivery_date || null,
      delivery_address: data.delivery_address || null,
      notes: data.notes || null,
    })
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  // Create initial transaction record
  await supabase.from("transactions").insert({
    order_id: order.id,
    amount: data.quantity_liters * data.unit_price,
    payment_status: "unpaid" as PaymentStatus,
  })

  revalidatePath("/dashboard/orders")
  revalidatePath("/dashboard")
  redirect("/dashboard/orders")
}

export async function updateOrder(id: string, data: OrderFormData) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("orders")
    .update({
      customer_name: data.customer_name || null,
      quantity_liters: data.quantity_liters,
      unit_price: data.unit_price,
      order_status: data.order_status,
      delivery_date: data.delivery_date || null,
      delivery_address: data.delivery_address || null,
      notes: data.notes || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/orders")
  revalidatePath(`/dashboard/orders/${id}`)
  revalidatePath("/dashboard")
  redirect("/dashboard/orders")
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const supabase = await createClient()

  const updates: Record<string, unknown> = {
    order_status: status,
    updated_at: new Date().toISOString(),
  }

  if (status === "delivered") {
    updates.delivery_date = new Date().toISOString().split("T")[0]
  }

  const { error } = await supabase
    .from("orders")
    .update(updates)
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/orders")
  revalidatePath(`/dashboard/orders/${id}`)
  revalidatePath("/dashboard")
}

export async function deleteOrder(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("orders")
    .delete()
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/orders")
  revalidatePath("/dashboard")
}
