"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search } from "lucide-react"
import { useTransition } from "react"

export function AnimalFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    startTransition(() => {
      router.push(`/dashboard/animals?${params.toString()}`)
    })
  }

  const handleSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set("search", value)
    } else {
      params.delete("search")
    }
    startTransition(() => {
      router.push(`/dashboard/animals?${params.toString()}`)
    })
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1 sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by tag or name..."
          defaultValue={searchParams.get("search") || ""}
          onChange={(e) => handleSearch(e.target.value)}
          className="bg-secondary pl-9"
        />
      </div>
      
      <Select
        defaultValue={searchParams.get("type") || "all"}
        onValueChange={(value) => updateFilter("type", value)}
      >
        <SelectTrigger className="w-full sm:w-40 bg-secondary">
          <SelectValue placeholder="Animal Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="cow">Cow</SelectItem>
          <SelectItem value="buffalo">Buffalo</SelectItem>
          <SelectItem value="goat">Goat</SelectItem>
        </SelectContent>
      </Select>

      <Select
        defaultValue={searchParams.get("health") || "all"}
        onValueChange={(value) => updateFilter("health", value)}
      >
        <SelectTrigger className="w-full sm:w-40 bg-secondary">
          <SelectValue placeholder="Health Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="healthy">Healthy</SelectItem>
          <SelectItem value="sick">Sick</SelectItem>
          <SelectItem value="recovering">Recovering</SelectItem>
          <SelectItem value="quarantine">Quarantine</SelectItem>
        </SelectContent>
      </Select>

      {isPending && (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      )}
    </div>
  )
}
