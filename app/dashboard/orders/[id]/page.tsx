import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Pencil, ArrowLeft, CircleDollarSign } from "lucide-react"
import type { Order, Transaction } from "@/lib/types/database"

interface OrderDetailPageProps {
  params: Promise<{ id: string }>
}

const statusColors = {
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
  processing: "bg-blue-500/20 text-blue-500 border-blue-500/50",
  delivered: "bg-green-500/20 text-green-500 border-green-500/50",
  cancelled: "bg-red-500/20 text-red-500 border-red-500/50",
}

const paymentStatusColors = {
  paid: "bg-green-500/20 text-green-500 border-green-500/50",
  unpaid: "bg-red-500/20 text-red-500 border-red-500/50",
  partial: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [orderRes, transactionsRes] = await Promise.all([
    supabase.from("orders").select("*").eq("id", id).single(),
    supabase.from("transactions").select("*").eq("order_id", id).order("created_at", { ascending: false }),
  ])

  if (!orderRes.data) {
    notFound()
  }

  const order = orderRes.data as Order
  const transactions = (transactionsRes.data || []) as Transaction[]
  const totalPaid = transactions
    .filter((t) => t.payment_status === "paid")
    .reduce((sum, t) => sum + Number(t.amount), 0)

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Order Details" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/dashboard/orders">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Orders
            </Button>
          </Link>
          <Link href={`/dashboard/orders/${id}/edit`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Pencil className="mr-2 h-4 w-4" />
              Edit Order
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Order Info Card */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{order.order_number}</CardTitle>
                <p className="text-muted-foreground">
                  Created on {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
              <Badge variant="outline" className={statusColors[order.order_status]}>
                {order.order_status}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-medium">{order.customer_name || "Walk-in Customer"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Quantity</p>
                  <p className="font-medium">{order.quantity_liters} Liters</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Unit Price</p>
                  <p className="font-medium">Rs. {order.unit_price}/L</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-xl font-bold text-primary">
                    Rs. {Number(order.total_amount).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Order Date</p>
                  <p className="font-medium">
                    {new Date(order.order_date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Delivery Date</p>
                  <p className="font-medium">
                    {order.delivery_date
                      ? new Date(order.delivery_date).toLocaleDateString()
                      : "Not scheduled"}
                  </p>
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <p className="text-sm text-muted-foreground">Delivery Address</p>
                  <p className="font-medium">{order.delivery_address || "Not provided"}</p>
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <p className="text-sm text-muted-foreground">Notes</p>
                  <p className="font-medium">{order.notes || "No notes"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CircleDollarSign className="h-5 w-5 text-primary" />
                Payment Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-2xl font-bold">Rs. {Number(order.total_amount).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Amount Paid</p>
                  <p className="text-xl font-bold text-primary">Rs. {totalPaid.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Balance</p>
                  <p className="text-lg font-medium text-destructive">
                    Rs. {(Number(order.total_amount) - totalPaid).toLocaleString()}
                  </p>
                </div>
                <div className="pt-4">
                  <p className="text-sm text-muted-foreground mb-2">Transactions</p>
                  {transactions.length === 0 ? (
                    <p className="text-sm">No transactions yet</p>
                  ) : (
                    <div className="space-y-2">
                      {transactions.map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={paymentStatusColors[t.payment_status]}>
                              {t.payment_status}
                            </Badge>
                            <span className="text-muted-foreground">
                              {t.payment_date
                                ? new Date(t.payment_date).toLocaleDateString()
                                : "—"}
                            </span>
                          </div>
                          <span className="font-medium">Rs. {Number(t.amount).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
