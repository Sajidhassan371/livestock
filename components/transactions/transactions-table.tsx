"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, CheckCircle, Eye } from "lucide-react"
import type { Transaction, Order } from "@/lib/types/database"
import Link from "next/link"
import { useTransition } from "react"
import { updateTransactionStatus } from "@/app/dashboard/transactions/actions"

interface TransactionsTableProps {
  transactions: (Transaction & { order: Pick<Order, 'id' | 'order_number' | 'customer_name' | 'total_amount'> })[]
}

const statusColors = {
  paid: "bg-green-500/20 text-green-500 border-green-500/50",
  unpaid: "bg-red-500/20 text-red-500 border-red-500/50",
  partial: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const updateFilter = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      params.set("status", value)
    } else {
      params.delete("status")
    }
    router.push(`/dashboard/transactions?${params.toString()}`)
  }

  const handleMarkPaid = (id: string) => {
    startTransition(async () => {
      await updateTransactionStatus(id, "paid")
    })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Transaction Records</CardTitle>
          <Select
            value={searchParams.get("status") || "all"}
            onValueChange={updateFilter}
          >
            <SelectTrigger className="w-40 bg-secondary">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="unpaid">Unpaid</SelectItem>
              <SelectItem value="partial">Partial</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order #</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment Date</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  No transactions found
                </TableCell>
              </TableRow>
            ) : (
              transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">
                    {transaction.order?.order_number || "—"}
                  </TableCell>
                  <TableCell>{transaction.order?.customer_name || "Walk-in"}</TableCell>
                  <TableCell className="font-medium">
                    Rs. {Number(transaction.amount).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusColors[transaction.payment_status]}>
                      {transaction.payment_status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {transaction.payment_date
                      ? new Date(transaction.payment_date).toLocaleDateString()
                      : "—"}
                  </TableCell>
                  <TableCell>{transaction.payment_method || "—"}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" disabled={isPending}>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {transaction.order && (
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/orders/${transaction.order.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Order
                            </Link>
                          </DropdownMenuItem>
                        )}
                        {transaction.payment_status !== "paid" && (
                          <DropdownMenuItem onClick={() => handleMarkPaid(transaction.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Mark as Paid
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
