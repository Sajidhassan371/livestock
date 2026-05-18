import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { TransactionStats } from "@/components/transactions/transaction-stats"
import type { Transaction, Order } from "@/lib/types/database"

interface TransactionsPageProps {
  searchParams: Promise<{
    status?: string
  }>
}

export default async function TransactionsPage({ searchParams }: TransactionsPageProps) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const params = await searchParams

  let query = supabase
    .from("transactions")
    .select(`
      *,
      order:orders(id, order_number, customer_name, total_amount)
    `)

  if (params.status && params.status !== "all") {
    query = query.eq("payment_status", params.status)
  }

  const { data: transactions } = await query.order("created_at", { ascending: false })

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Transactions" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Payment Transactions</h2>
          <p className="text-muted-foreground">
            Track payments and manage transaction records
          </p>
        </div>

        <TransactionStats transactions={(transactions || []) as (Transaction & { order: Pick<Order, 'id' | 'order_number' | 'customer_name' | 'total_amount'> })[]} />
        
        <div className="mt-6">
          <TransactionsTable transactions={(transactions || []) as (Transaction & { order: Pick<Order, 'id' | 'order_number' | 'customer_name' | 'total_amount'> })[]} />
        </div>
      </div>
    </div>
  )
}
