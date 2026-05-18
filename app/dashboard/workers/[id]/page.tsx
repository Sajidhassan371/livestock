import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard/header"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Pencil, ArrowLeft, Phone, Mail, Calendar, Briefcase } from "lucide-react"
import type { Worker } from "@/lib/types/database"

interface WorkerDetailPageProps {
  params: Promise<{ id: string }>
}

const roleColors = {
  admin: "bg-purple-500/20 text-purple-500 border-purple-500/50",
  supervisor: "bg-blue-500/20 text-blue-500 border-blue-500/50",
  milker: "bg-green-500/20 text-green-500 border-green-500/50",
  feeder: "bg-yellow-500/20 text-yellow-500 border-yellow-500/50",
  veterinarian: "bg-red-500/20 text-red-500 border-red-500/50",
  general: "bg-gray-500/20 text-gray-500 border-gray-500/50",
}

export default async function WorkerDetailPage({ params }: WorkerDetailPageProps) {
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

  const workerData = worker as Worker

  // Calculate tenure
  const hireDate = new Date(workerData.hire_date)
  const now = new Date()
  const tenureMonths = Math.floor((now.getTime() - hireDate.getTime()) / (1000 * 60 * 60 * 24 * 30))
  const tenureYears = Math.floor(tenureMonths / 12)
  const remainingMonths = tenureMonths % 12

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <DashboardHeader title="Worker Details" userEmail={user?.email} />
      
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/dashboard/workers">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Workers
            </Button>
          </Link>
          <Link href={`/dashboard/workers/${id}/edit`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Pencil className="mr-2 h-4 w-4" />
              Edit Worker
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Info Card */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{workerData.name}</CardTitle>
                <p className="text-muted-foreground capitalize">{workerData.shift || "No shift assigned"} shift</p>
              </div>
              <Badge variant="outline" className={roleColors[workerData.role]}>
                {workerData.role}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{workerData.phone || "Not provided"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{workerData.email || "Not provided"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Hire Date</p>
                    <p className="font-medium">
                      {new Date(workerData.hire_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tenure</p>
                    <p className="font-medium">
                      {tenureYears > 0 ? `${tenureYears} years ` : ""}
                      {remainingMonths} months
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Salary Card */}
          <Card>
            <CardHeader>
              <CardTitle>Compensation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Salary</p>
                  <p className="text-2xl font-bold text-primary">
                    {workerData.salary
                      ? `Rs. ${Number(workerData.salary).toLocaleString()}`
                      : "Not set"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Annual Salary</p>
                  <p className="text-lg font-medium">
                    {workerData.salary
                      ? `Rs. ${(Number(workerData.salary) * 12).toLocaleString()}`
                      : "—"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
