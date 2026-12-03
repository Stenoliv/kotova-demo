
import { Pencil, Trash2 } from "lucide-react";
import type { Employee, CleaningSite, Shift } from "@/types";

type ShiftTableProps = {
  employees: Employee[];
  sites: CleaningSite[];
  shifts: Shift[];
  onEdit: (shift: Shift) => void;
  onDelete: (shiftId: string) => void;
};

export default function ShiftTable({
  employees,
  sites,
  shifts,
  onEdit,
  onDelete,
}: ShiftTableProps) {
  const sortedShifts = [...shifts].sort((a, b) =>
    a.startTime.localeCompare(b.startTime)
  );

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 px-6 py-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Päivän työvuorot
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Työntekijöiden tämän päivän työtehtävät
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-6 py-3 font-medium">Työntekijä</th>
              <th className="px-6 py-3 font-medium">Kohde</th>
              <th className="px-6 py-3 font-medium">Työtyyppi</th>
              <th className="px-6 py-3 font-medium">Työaika</th>
              <th className="px-6 py-3 font-medium">Kesto</th>
              <th className="px-6 py-3 text-right font-medium">Toiminnot</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {sortedShifts.map((shift) => {
              const employee = employees.find(
                (item) => item.id === shift.employeeId
              );

              const site = sites.find(
                (item) => item.id === shift.siteId
              );

                const start = shift.startTime.split(":").map(Number);
                const end = shift.endTime.split(":").map(Number);

                const durationMinutes = end[0] * 60 + end[1] - (start[0] * 60 + start[1]);

                const hours = Math.floor(durationMinutes / 60);
                const minutes = durationMinutes % 60;

                const durationLabel =
                minutes === 0
                    ? `${hours} h`
                    : hours === 0
                    ? `${minutes} min`
                    : `${hours} h ${minutes} min`;

              return (
                <tr
                  key={shift.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap px-6 py-4">
                    <p className="font-medium text-gray-900">
                      {employee?.name ?? "Tuntematon työntekijä"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {employee?.role}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    {site?.name ?? "Tuntematon kohde"}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {shift.service}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    {shift.startTime} – {shift.endTime}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {durationLabel}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(shift)}
                        aria-label="Muokkaa työvuoroa"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(shift.id)}
                        aria-label="Poista työvuoro"
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {shifts.length === 0 && (
        <p className="p-8 text-center text-sm text-gray-500">
          Tälle päivälle ei ole vielä työvuoroja.
        </p>
      )}
    </div>
  );
}
