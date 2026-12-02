
import { CalendarDays, Users, UserCheck, MapPin } from "lucide-react";
import type { Employee, Shift } from "@/types";

type StatsCardsProps = {
  employees: Employee[];
  shifts: Shift[];
};

export default function StatsCards({
  employees,
  shifts,
}: StatsCardsProps) {
  const workingEmployeeIds = new Set(
    shifts.map((shift) => shift.employeeId)
  );

  const workingEmployees = workingEmployeeIds.size;
  const availableEmployees = employees.length - workingEmployees;

  const stats = [
    {
      label: "Työvuoroja tänään",
      value: shifts.length,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Työntekijöitä työssä",
      value: workingEmployees,
      icon: UserCheck,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Vapaita työntekijöitä",
      value: availableEmployees,
      icon: Users,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Työntekijöitä yhteensä",
      value: employees.length,
      icon: MapPin,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                {stat.label}
              </p>

              <div className={`rounded-lg p-2 ${stat.bg}`}>
                <Icon size={20} className={stat.color} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-bold text-gray-900">
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
