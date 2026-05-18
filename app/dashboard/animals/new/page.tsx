import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { AnimalForm } from "@/components/animals/animal-form"

export default async function NewAnimalPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Add Animal" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <AnimalForm />
      </div>
    </div>
  )
}
