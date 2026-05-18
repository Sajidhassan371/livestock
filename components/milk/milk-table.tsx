"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import type { MilkProduction, Animal } from "@/lib/types/database"
import Link from "next/link"
import { useState, useTransition } from "react"
import { deleteMilkRecord } from "@/app/dashboard/milk/actions"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface MilkProductionTableProps {
  production: (MilkProduction & { animal: Pick<Animal, 'id' | 'tag_number' | 'name' | 'animal_type'> })[]
  animals: Pick<Animal, 'id' | 'tag_number' | 'name' | 'animal_type'>[]
  selectedDate: string
}

const typeColors = {
  cow: "bg-blue-500/20 text-blue-500 border-blue-500/50",
  buffalo: "bg-orange-500/20 text-orange-500 border-orange-500/50",
  goat: "bg-teal-500/20 text-teal-500 border-teal-500/50",
}

export function MilkProductionTable({ production, animals, selectedDate }: MilkProductionTableProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/dashboard/milk?${params.toString()}`)
  }

  const handleDelete = () => {
    if (!deleteId) return
    startTransition(async () => {
      await deleteMilkRecord(deleteId)
      setDeleteId(null)
    })
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Production Records</CardTitle>
            <div className="flex gap-2">
              <Input
                type="date"
                value={searchParams.get("date") || ""}
                onChange={(e) => updateFilter("date", e.target.value)}
                className="w-auto bg-secondary"
              />
              <Select
                value={searchParams.get("animal") || "all"}
                onValueChange={(value) => updateFilter("animal", value)}
              >
                <SelectTrigger className="w-48 bg-secondary">
                  <SelectValue placeholder="All Animals" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Animals</SelectItem>
                  {animals.map((animal) => (
                    <SelectItem key={animal.id} value={animal.id}>
                      {animal.tag_number} - {animal.name || animal.animal_type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Animal</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Morning</TableHead>
                <TableHead>Evening</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {production.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                    No production records found
                  </TableCell>
                </TableRow>
              ) : (
                production.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      {new Date(record.production_date).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-medium">
                      {record.animal?.tag_number} - {record.animal?.name || "Unnamed"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={typeColors[record.animal?.animal_type || 'cow']}>
                        {record.animal?.animal_type}
                      </Badge>
                    </TableCell>
                    <TableCell>{record.morning_yield}L</TableCell>
                    <TableCell>{record.evening_yield}L</TableCell>
                    <TableCell className="font-medium text-primary">
                      {record.total_yield}L
                    </TableCell>
                    <TableCell>{record.quality_grade || "—"}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/milk/${record.id}/edit`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeleteId(record.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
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

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this milk production record?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
