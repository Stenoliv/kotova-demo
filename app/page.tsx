
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import DashboardClient from "@/components/dashboard/DashboardClient";

import { employees, sites, shifts } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex min-w-0 flex-1 flex-col">
        <Header />

        <DashboardClient
          employees={employees}
          sites={sites}
          initialShifts={shifts}
        />
      </main>
    </div>
  );
}
