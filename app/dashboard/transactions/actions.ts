"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import type { PaymentStatus } from "@/lib/types/database"

export async function updateTransactionStatus(id: string, status: PaymentStatus) {
  const supabase = await createClient()

  const updates: Record<string, unknown> = {
    payment_status: status,
    updated_at: new Date().toISOString(),
  }

  if (status === "paid") {
    updates.payment_date = new Date().toISOString().split("T")[0]
  }

  const { error } = await supabase
    .from("transactions")
    .update(updates)
    .eq("id", id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/transactions")
  revalidatePath("/dashboard/orders")
  revalidatePath("/dashboard")
}
