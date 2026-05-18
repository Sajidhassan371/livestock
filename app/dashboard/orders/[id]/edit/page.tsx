import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { OrderForm } from "@/components/orders/order-form"
import { notFound } from "next/navigation"
import type { Order } from "@/lib/types/database"

interface EditOrderPageProps {
  params: Promise<{ id: string }>
}

export default async function EditOrderPage({ params }: EditOrderPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: order } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .single()

  if (!order) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Edit Order" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <OrderForm order={order as Order} />
      </div>
    </div>
  )
}
