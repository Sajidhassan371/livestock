"use client"

import { Card, CardContent } from "@/components/ui/card"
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react"
import type { Animal } from "@/lib/types/database"
import Link from "next/link"
import { useState, useTransition } from "react"
import { deleteAnimal } from "@/app/dashboard/animals/actions"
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

interface AnimalsTableProps {
  animals: Animal[]
}

const healthColors = {
  healthy: "bg-green-500/20 text-green-500 border-green-500/50",
  sick: "bg-red-500/20 text-red-500 border-red-500/50",
  recovering: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
  quarantine: "bg-purple-500/20 text-purple-500 border-purple-500/50",
}

const typeColors = {
  cow: "bg-blue-500/20 text-blue-500 border-blue-500/50",
  buffalo: "bg-orange-500/20 text-orange-500 border-orange-500/50",
  goat: "bg-teal-500/20 text-teal-500 border-teal-500/50",
}

export function AnimalsTable({ animals }: AnimalsTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    if (!deleteId) return
    startTransition(async () => {
      await deleteAnimal(deleteId)
      setDeleteId(null)
    })
  }

  return (
    <>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tag #</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Purchase Date</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {animals.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                    No animals found. Add your first animal to get started.
                  </TableCell>
                </TableRow>
              ) : (
                animals.map((animal) => (
                  <TableRow key={animal.id}>
                    <TableCell className="font-medium">{animal.tag_number}</TableCell>
                    <TableCell>{animal.name || "—"}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={typeColors[animal.animal_type]}>
                        {animal.animal_type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {animal.age_months < 12
                        ? `${animal.age_months} months`
                        : `${Math.floor(animal.age_months / 12)}y ${animal.age_months % 12}m`}
                    </TableCell>
                    <TableCell>{animal.weight_kg ? `${animal.weight_kg} kg` : "—"}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={healthColors[animal.health_status]}>
                        {animal.health_status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {animal.purchase_date
                        ? new Date(animal.purchase_date).toLocaleDateString()
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/animals/${animal.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/dashboard/animals/${animal.id}/edit`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeleteId(animal.id)}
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
            <AlertDialogTitle>Delete Animal</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this animal? This action cannot be undone.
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
