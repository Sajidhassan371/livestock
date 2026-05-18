import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { AnimalForm } from "@/components/animals/animal-form"
import { notFound } from "next/navigation"
import type { Animal } from "@/lib/types/database"

interface EditAnimalPageProps {
  params: Promise<{ id: string }>
}

export default async function EditAnimalPage({ params }: EditAnimalPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: animal } = await supabase
    .from("animals")
    .select("*")
    .eq("id", id)
    .single()

  if (!animal) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Edit Animal" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <AnimalForm animal={animal as Animal} />
      </div>
    </div>
  )
}
