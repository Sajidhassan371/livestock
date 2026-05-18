import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { MilkForm } from "@/components/milk/milk-form"
import { notFound } from "next/navigation"
import type { Animal, MilkProduction } from "@/lib/types/database"

interface EditMilkPageProps {
  params: Promise<{ id: string }>
}

export default async function EditMilkPage({ params }: EditMilkPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [recordRes, animalsRes] = await Promise.all([
    supabase.from("milk_production").select("*").eq("id", id).single(),
    supabase.from("animals").select("id, tag_number, name, animal_type").eq("is_active", true).order("tag_number"),
  ])

  if (!recordRes.data) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Edit Record" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <MilkForm 
          animals={(animalsRes.data || []) as Pick<Animal, 'id' | 'tag_number' | 'name' | 'animal_type'>[]} 
          record={recordRes.data as MilkProduction}
        />
      </div>
    </div>
  )
}
