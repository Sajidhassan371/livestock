import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, Stethoscope, Briefcase } from "lucide-react"
import type { Worker } from "@/lib/types/database"

interface WorkerStatsProps {
  workers: Worker[]
}

export function WorkerStats({ workers }: WorkerStatsProps) {
  const milkers = workers.filter((w) => w.role === "milker")
  const feeders = workers.filter((w) => w.role === "feeder")
  const vets = workers.filter((w) => w.role === "veterinarian")
  const supervisors = workers.filter((w) => w.role === "supervisor" || w.role === "admin")

  const totalSalary = workers.reduce((sum, w) => sum + (Number(w.salary) || 0), 0)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Workers
          </CardTitle>
          <Users className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{workers.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">Active staff</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Milkers
          </CardTitle>
          <UserCheck className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{milkers.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">Milking staff</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Feeders
          </CardTitle>
          <Briefcase className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{feeders.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">Feeding staff</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Veterinarians
          </CardTitle>
          <Stethoscope className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{vets.length}</div>
          <p className="mt-1 text-xs text-muted-foreground">Medical staff</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Monthly Payroll
          </CardTitle>
          <Users className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            Rs. {totalSalary.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {supervisors.length} supervisors
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
