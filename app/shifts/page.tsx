import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ShiftsPageClient from "@/components/shifts/ShiftsPageClient";

import { employees, sites, shifts } from "@/lib/mock-data";

export default function ShiftsPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex min-w-0 flex-1 flex-col">
        <Header />

        <ShiftsPageClient
          employees={employees}
          sites={sites}
          initialShifts={shifts}
        />
      </main>
    </div>
  );
}