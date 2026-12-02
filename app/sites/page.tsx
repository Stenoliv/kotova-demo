import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import SitesPageClient from "@/components/sites/SitesPageClient";

import { employees, sites, shifts } from "@/lib/mock-data";

export default function SitesPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex min-w-0 flex-1 flex-col">
        <Header />

        <SitesPageClient
          sites={sites}
          employees={employees}
          initialShifts={shifts}
        />
      </main>
    </div>
  );
}