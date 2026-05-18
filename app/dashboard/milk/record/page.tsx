import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { MilkForm } from "@/components/milk/milk-form"
import type { Animal } from "@/lib/types/database"

export default async function RecordMilkPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: animals } = await supabase
    .from("animals")
    .select("id, tag_number, name, animal_type")
    .eq("is_active", true)
    .order("tag_number")

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Record Production" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <MilkForm animals={(animals || []) as Pick<Animal, 'id' | 'tag_number' | 'name' | 'animal_type'>[]} />
      </div>
    </div>
  )
}
