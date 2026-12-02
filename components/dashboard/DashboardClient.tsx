
"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Users,
  Building2,
  CalendarDays,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import type { Employee, CleaningSite, Shift } from "@/types";
import AddShiftModal from "@/components/shifts/AddShiftModal";
import { validateShift } from "@/lib/validation";

type DashboardClientProps = {
  employees: Employee[];
  sites: CleaningSite[];
  initialShifts: Shift[];
};

export default function DashboardClient({
  employees,
  sites,
  initialShifts,
}: DashboardClientProps) {
  const [shifts, setShifts] = useState<Shift[]>(initialShifts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    initialShifts[0]?.date ?? "2026-12-01"
  );

  // Haetaan tallennetut työvuorot selaimesta
  useEffect(() => {
    const savedShifts = localStorage.getItem("kotova-shifts");

    if (savedShifts) {
      try {
        const parsedShifts = JSON.parse(savedShifts) as Shift[];
        setShifts(parsedShifts);

        if (parsedShifts.length > 0) {
          setSelectedDate(parsedShifts[0].date);
        }
      } catch (error) {
        console.error("Työvuorojen lataaminen epäonnistui:", error);
      }
    }

    setIsLoaded(true);
  }, []);

  // Tallennetaan muutokset selaimeen
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem("kotova-shifts", JSON.stringify(shifts));
    } catch (error) {
      console.error("Työvuorojen tallentaminen epäonnistui:", error);
    }
  }, [shifts, isLoaded]);

  // Tallennetaan uusi tai muokattu työvuoro
  async function handleSaveShift(
    newShift: Shift
  ): Promise<string | null> {
    try {
      const response = await fetch("/api/shifts/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          candidate: newShift,
          existingShifts: shifts,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return data.message ?? "Työvuoron tarkistus epäonnistui.";
      }

      setShifts((currentShifts) => {
        const shiftExists = currentShifts.some(
          (shift) => shift.id === newShift.id
        );

        if (shiftExists) {
          return currentShifts.map((shift) =>
            shift.id === newShift.id ? newShift : shift
          );
        }

        return [...currentShifts, newShift];
      });

      setSelectedDate(newShift.date);
      setIsModalOpen(false);

      return null;
    } catch {
      return "Palvelimeen ei saatu yhteyttä. Yritä uudelleen.";
    }
  }

  // Näytetään valitun päivän tiedot
  const dailyShifts = shifts.filter(
    (shift) => shift.date === selectedDate
  );

  const sortedDailyShifts = [...dailyShifts].sort((a, b) =>
    a.startTime.localeCompare(b.startTime)
  );

  const workingEmployeeIds = new Set(
    dailyShifts.map((shift) => shift.employeeId)
  );

  const activeSiteIds = new Set(
    dailyShifts.map((shift) => shift.siteId)
  );

  const workingEmployees = workingEmployeeIds.size;
  const availableEmployees = employees.length - workingEmployees;

  // Tarkistetaan, onko päivän työvuoroissa ongelmia
  const problemShifts = dailyShifts.filter(
    (shift) => validateShift(shift, dailyShifts).valid === false
  );

  const formattedDate = new Date(
    `${selectedDate}T12:00:00`
  ).toLocaleDateString("fi-FI", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-8 p-8">
      {/* Sivun otsikko */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Tervetuloa Kotovan työnjohtoon
          </h1>

          <p className="mt-2 text-gray-500">
            Tässä näet päivän työtilanteen ja tärkeimmät huomiot.
          </p>

          <p className="mt-2 text-sm font-medium capitalize text-gray-600">
            {formattedDate}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Lisää työvuoro
        </button>
      </div>

      {/* Päivän tilastot */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Päivän tilanne
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Töissä tänään</p>
              <Users className="text-blue-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {workingEmployees} / {employees.length}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Työntekijää
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Työvuoroja</p>
              <CalendarDays className="text-blue-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {dailyShifts.length}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Vuoroa tänään
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Aktiivisia kohteita</p>
              <Building2 className="text-blue-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {activeSiteIds.size}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Kohdetta tänään
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Vapaita työntekijöitä</p>
              <Clock className="text-blue-600" size={21} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {availableEmployees}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Ei työvuoroa tänään
            </p>
          </div>
        </div>
      </section>

      {/* Huomiot */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Päivän huomiot
        </h2>

        {problemShifts.length === 0 ? (
          <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-5">
            <CheckCircle2
              className="mt-0.5 shrink-0 text-green-600"
              size={22}
            />
            <div>
              <p className="font-semibold text-green-800">
                Ei havaittuja ongelmia
              </p>
              <p className="mt-1 text-sm text-green-700">
                Työvuoroissa ei ole havaittu päällekkäisyyksiä
                tai liian lyhyitä siirtymäaikoja.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <AlertTriangle
              className="mt-0.5 shrink-0 text-amber-600"
              size={22}
            />
            <div>
              <p className="font-semibold text-amber-800">
                Tarkistettavia työvuoroja: {problemShifts.length}
              </p>
              <p className="mt-1 text-sm text-amber-700">
                Päivän työvuoroissa on mahdollisia päällekkäisyyksiä
                tai liian lyhyitä siirtymäaikoja.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Työntekijöiden tilanne ja päivän vuorot */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Työntekijöiden tilanne
          </h2>

          <div className="divide-y divide-gray-100">
            {employees.map((employee) => {
              const employeeShifts = sortedDailyShifts.filter(
                (shift) => shift.employeeId === employee.id
              );

              const isWorking = employeeShifts.length > 0;

              return (
                <div
                  key={employee.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {employee.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {isWorking
                        ? employeeShifts
                            .map(
                              (shift) =>
                                `${shift.startTime}–${shift.endTime}`
                            )
                            .join(", ")
                        : "Ei työvuoroa tänään"}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                      isWorking
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {isWorking ? "Töissä" : "Vapaa"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Päivän työvuorot
          </h2>

          {sortedDailyShifts.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-500">
              Tälle päivälle ei ole työvuoroja.
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {sortedDailyShifts.slice(0, 5).map((shift) => {
                const employee = employees.find(
                  (item) => item.id === shift.employeeId
                );

                const site = sites.find(
                  (item) => item.id === shift.siteId
                );

                return (
                  <div
                    key={shift.id}
                    className="py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-gray-900">
                        {employee?.name ?? "Tuntematon työntekijä"}
                      </p>

                      <span className="shrink-0 text-sm font-medium text-gray-700">
                        {shift.startTime}–{shift.endTime}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                      <MapPin size={13} />
                      {site?.name ?? "Tuntematon kohde"}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {sortedDailyShifts.length > 5 && (
            <p className="mt-3 text-sm text-gray-500">
              Lisäksi {sortedDailyShifts.length - 5} muuta työvuoroa.
              Katso kaikki Työvuorot-sivulta.
            </p>
          )}
        </section>
      </div>

      {/* Työvuoron lisäysmodaali */}
      {isModalOpen && (
        <AddShiftModal
          employees={employees}
          sites={sites}
          initialDate={selectedDate}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveShift}
        />
      )}
    </div>
  );
}
