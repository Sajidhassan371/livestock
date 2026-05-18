import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CircleDollarSign, CheckCircle2, Clock, AlertTriangle } from "lucide-react"
import type { Transaction, Order } from "@/lib/types/database"

interface TransactionStatsProps {
  transactions: (Transaction & { order: Pick<Order, 'id' | 'order_number' | 'customer_name' | 'total_amount'> })[]
}

export function TransactionStats({ transactions }: TransactionStatsProps) {
  const paid = transactions.filter((t) => t.payment_status === "paid")
  const unpaid = transactions.filter((t) => t.payment_status === "unpaid")
  const partial = transactions.filter((t) => t.payment_status === "partial")

  const totalPaid = paid.reduce((sum, t) => sum + Number(t.amount), 0)
  const totalUnpaid = unpaid.reduce((sum, t) => sum + Number(t.amount), 0)
  const totalPartial = partial.reduce((sum, t) => sum + Number(t.amount), 0)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Collected
          </CardTitle>
          <CircleDollarSign className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            Rs. {totalPaid.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {paid.length} transactions
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Paid
          </CardTitle>
          <CheckCircle2 className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{paid.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Rs. {totalPaid.toLocaleString()}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Unpaid
          </CardTitle>
          <Clock className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{unpaid.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Rs. {totalUnpaid.toLocaleString()} pending
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Partial Payments
          </CardTitle>
          <AlertTriangle className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{partial.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Rs. {totalPartial.toLocaleString()} partial
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
