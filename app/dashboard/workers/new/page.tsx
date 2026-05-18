import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { WorkerForm } from "@/components/workers/worker-form"

export default async function NewWorkerPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Add Worker" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <WorkerForm />
      </div>
    </div>
  )
}
