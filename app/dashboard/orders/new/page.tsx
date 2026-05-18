import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { OrderForm } from "@/components/orders/order-form"

export default async function NewOrderPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="New Order" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <OrderForm />
      </div>
    </div>
  )
}
