import { AuthProvider } from "@/components/providers/auth-provider";
import { DashboardSidebar, DashboardHeader } from "@/components/dashboard/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-background">
        <DashboardSidebar />
        <div className="lg:pl-[260px]">
          <DashboardHeader />
          <main className="p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
