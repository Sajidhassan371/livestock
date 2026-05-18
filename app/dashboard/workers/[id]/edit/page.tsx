import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { WorkerForm } from "@/components/workers/worker-form"
import { notFound } from "next/navigation"
import type { Worker } from "@/lib/types/database"

interface EditWorkerPageProps {
  params: Promise<{ id: string }>
}

export default async function EditWorkerPage({ params }: EditWorkerPageProps) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: worker } = await supabase
    .from("workers")
    .select("*")
    .eq("id", id)
    .single()

  if (!worker) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Edit Worker" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <WorkerForm worker={worker as Worker} />
      </div>
    </div>
  )
}
