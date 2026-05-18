"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { createOrder, updateOrder } from "@/app/dashboard/orders/actions"
import type { Order, OrderStatus } from "@/lib/types/database"
import { Spinner } from "@/components/ui/spinner"

interface OrderFormProps {
  order?: Order
}

export function OrderForm({ order }: OrderFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    customer_name: order?.customer_name || "",
    quantity_liters: order?.quantity_liters?.toString() || "",
    unit_price: order?.unit_price?.toString() || "50",
    order_status: (order?.order_status || "pending") as OrderStatus,
    delivery_date: order?.delivery_date || "",
    delivery_address: order?.delivery_address || "",
    notes: order?.notes || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!formData.quantity_liters) {
      setError("Please enter quantity")
      return
    }

    startTransition(async () => {
      try {
        const data = {
          ...formData,
          quantity_liters: Number(formData.quantity_liters),
          unit_price: Number(formData.unit_price),
        }

        if (order) {
          await updateOrder(order.id, data)
        } else {
          await createOrder(data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong")
      }
    })
  }

  const totalAmount = Number(formData.quantity_liters || 0) * Number(formData.unit_price || 0)

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle>{order ? "Edit Order" : "Create New Order"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="customer_name">Customer Name</FieldLabel>
              <Input
                id="customer_name"
                value={formData.customer_name}
                onChange={(e) =>
                  setFormData({ ...formData, customer_name: e.target.value })
                }
                placeholder="e.g., Ahmad Ali"
                className="bg-secondary"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="quantity_liters">Quantity (Liters) *</FieldLabel>
                <Input
                  id="quantity_liters"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.quantity_liters}
                  onChange={(e) =>
                    setFormData({ ...formData, quantity_liters: e.target.value })
                  }
                  placeholder="e.g., 10"
                  required
                  className="bg-secondary"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="unit_price">Price per Liter (Rs)</FieldLabel>
                <Input
                  id="unit_price"
                  type="number"
                  step="1"
                  min="0"
                  value={formData.unit_price}
                  onChange={(e) =>
                    setFormData({ ...formData, unit_price: e.target.value })
                  }
                  className="bg-secondary"
                />
              </Field>

              <Field>
                <FieldLabel>Total Amount</FieldLabel>
                <div className="flex h-10 items-center rounded-md border border-border bg-secondary px-3 text-lg font-bold text-primary">
                  Rs. {totalAmount.toLocaleString()}
                </div>
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="order_status">Status</FieldLabel>
                <Select
                  value={formData.order_status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, order_status: value as OrderStatus })
                  }
                >
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="delivery_date">Delivery Date</FieldLabel>
                <Input
                  id="delivery_date"
                  type="date"
                  value={formData.delivery_date}
                  onChange={(e) =>
                    setFormData({ ...formData, delivery_date: e.target.value })
                  }
                  className="bg-secondary"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="delivery_address">Delivery Address</FieldLabel>
              <Input
                id="delivery_address"
                value={formData.delivery_address}
                onChange={(e) =>
                  setFormData({ ...formData, delivery_address: e.target.value })
                }
                placeholder="e.g., House 123, Street 5, Sector F-10"
                className="bg-secondary"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="notes">Notes</FieldLabel>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="Any additional notes..."
                rows={3}
                className="bg-secondary"
              />
            </Field>

            {error && (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isPending ? (
                  <>
                    <Spinner className="mr-2" />
                    {order ? "Updating..." : "Creating..."}
                  </>
                ) : order ? (
                  "Update Order"
                ) : (
                  "Create Order"
                )}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
