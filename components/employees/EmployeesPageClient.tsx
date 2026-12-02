"use client";

import { useEffect, useState } from "react";
import { Search, Users, UserCheck, UserRound } from "lucide-react";

import type { Employee, Shift } from "@/types";

type Props = {
  employees: Employee[];
  initialShifts: Shift[];
};

export default function EmployeesPageClient({
  employees,
  initialShifts,
}: Props) {
  const [shifts, setShifts] = useState<Shift[]>(initialShifts);
  const [selectedDate, setSelectedDate] = useState(
    initialShifts[0]?.date ?? "2026-12-01"
  );
  const [search, setSearch] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Ladataan tallennetut työvuorot.
  useEffect(() => {
    const savedShifts = localStorage.getItem("kotova-shifts");

    if (savedShifts) {
      try {
        setShifts(JSON.parse(savedShifts) as Shift[]);
      } catch (error) {
        console.error("Työvuorojen lataaminen epäonnistui:", error);
      }
    }

    setIsLoaded(true);
  }, []);

  // Tallennetaan selaimesta ladatut tiedot vasta latauksen jälkeen.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem("kotova-shifts", JSON.stringify(shifts));
    } catch (error) {
      console.error("Työvuorojen tallentaminen epäonnistui:", error);
    }
  }, [shifts, isLoaded]);

  const dailyShifts = shifts.filter(
    (shift) => shift.date === selectedDate
  );

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  const workingEmployeeIds = new Set(
    dailyShifts.map((shift) => shift.employeeId)
  );

  const workingCount = workingEmployeeIds.size;
  const availableCount = employees.length - workingCount;

  return (
    <div className="space-y-8 p-8">
      {/* Otsikko */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Työntekijät
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Tarkastele henkilöstöä ja työntekijöiden päivittäisiä työvuoroja.
        </p>
      </div>

      {/* Yhteenveto */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Users size={22} className="text-blue-600" />
            <span className="text-sm text-gray-500">
              Työntekijöitä yhteensä
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {employees.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <UserCheck size={22} className="text-blue-600" />
            <span className="text-sm text-gray-500">
              Työvuorossa
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {workingCount}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <UserRound size={22} className="text-green-600" />
            <span className="text-sm text-gray-500">
              Vapaana
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {availableCount}
          </p>
        </div>
      </div>

      {/* Haku ja päivämäärä */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Hae työntekijää nimellä..."
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm text-gray-900"
          />
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
      </div>

      {/* Työntekijälista */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Henkilöstöluettelo
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Työntekijöiden työtilanne valittuna päivänä.
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredEmployees.map((employee) => {
            const employeeShifts = dailyShifts
              .filter((shift) => shift.employeeId === employee.id)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));

            const isWorking = employeeShifts.length > 0;

            return (
              <div
                key={employee.id}
                className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                  <UserRound size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-medium text-gray-900">
                    {employee.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {employee.role}
                  </p>
                </div>

                <div className="flex-1">
                  {isWorking ? (
                    <div className="space-y-1">
                      {employeeShifts.map((shift) => (
                        <p
                          key={shift.id}
                          className="text-sm text-gray-600"
                        >
                          {shift.startTime}–{shift.endTime}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400">
                      Ei työvuoroa
                    </p>
                  )}
                </div>

                <div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      isWorking
                        ? "bg-blue-50 text-blue-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {isWorking ? "Työvuorossa" : "Vapaana"}
                  </span>
                </div>
              </div>
            );
          })}

          {filteredEmployees.length === 0 && (
            <p className="p-8 text-center text-sm text-gray-500">
              Työntekijöitä ei löytynyt hakusanalla "{search}".
            </p>
          )}
        </div>
      </div>
    </div>
  );
}