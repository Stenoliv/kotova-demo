import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import EmployeesPageClient from "@/components/employees/EmployeesPageClient";

import { employees, shifts } from "@/lib/mock-data";

export default function EmployeesPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 flex min-w-0 flex-1 flex-col">
        <Header />

        <EmployeesPageClient
          employees={employees}
          initialShifts={shifts}
        />
      </main>
    </div>
  );
}