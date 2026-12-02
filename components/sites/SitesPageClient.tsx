"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Building2,
  ClipboardList,
  MapPin,
  CalendarDays,
} from "lucide-react";

import type { Employee, CleaningSite, Shift } from "@/types";

type Props = {
  sites: CleaningSite[];
  employees: Employee[];
  initialShifts: Shift[];
};

export default function SitesPageClient({
  sites,
  employees,
  initialShifts,
}: Props) {
  const [shifts, setShifts] = useState<Shift[]>(initialShifts);
  const [selectedDate, setSelectedDate] = useState(
    initialShifts[0]?.date ?? "2026-12-01"
  );
  const [search, setSearch] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Ladataan työvuorot selaimen LocalStoragesta.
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

  const dailyShifts = shifts.filter(
    (shift) => shift.date === selectedDate
  );

  const filteredSites = sites.filter((site) =>
    `${site.name} ${site.address}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeSiteIds = new Set(
    dailyShifts.map((shift) => shift.siteId)
  );

  return (
    <div className="space-y-8 p-8">
      {/* Otsikko */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Siivouskohteet
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Tarkastele siivouskohteita ja niihin suunniteltuja työvuoroja.
        </p>
      </div>

      {/* Yhteenveto */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Building2 size={22} className="text-blue-600" />
            <span className="text-sm text-gray-500">
              Kohteita yhteensä
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {sites.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Building2 size={22} className="text-blue-600" />
            <span className="text-sm text-gray-500">
              Kohteita käytössä
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {activeSiteIds.size}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <ClipboardList size={22} className="text-blue-600" />
            <span className="text-sm text-gray-500">
              Työvuoroja
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {dailyShifts.length}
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
            placeholder="Hae kohdetta nimellä tai osoitteella..."
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm text-gray-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays size={18} className="text-gray-500" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
          />
        </div>
      </div>

      {/* Kohdelista */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Kohdeluettelo
        </h2>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredSites.map((site) => {
            const siteShifts = dailyShifts
              .filter((shift) => shift.siteId === site.id)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));

            const employeeIds = new Set(
              siteShifts.map((shift) => shift.employeeId)
            );

            return (
              <div
                key={site.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Building2 size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {site.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                      <MapPin size={14} />
                      {site.address}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      siteShifts.length > 0
                        ? "bg-blue-50 text-blue-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {siteShifts.length > 0 ? "Käytössä" : "Ei vuoroja"}
                  </span>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">
                      Päivän työvuorot
                    </p>
                    <p className="text-xs text-gray-500">
                      {employeeIds.size} työntekijää
                    </p>
                  </div>

                  {siteShifts.length > 0 ? (
                    <div className="space-y-3">
                      {siteShifts.map((shift) => {
                        const employee = employees.find(
                          (item) => item.id === shift.employeeId
                        );

                        return (
                          <div
                            key={shift.id}
                            className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 p-3"
                          >
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {employee?.name ?? "Tuntematon työntekijä"}
                              </p>
                              <p className="text-xs text-gray-500">
                                {employee?.role}
                              </p>
                            </div>

                            <p className="whitespace-nowrap text-sm font-medium text-gray-700">
                              {shift.startTime}–{shift.endTime}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="rounded-lg bg-gray-50 p-4 text-center text-sm text-gray-500">
                      Tälle päivälle ei ole suunniteltuja työvuoroja.
                    </p>
                  )}
                </div>
              </div>
            );
          })}

          {filteredSites.length === 0 && (
            <p className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
              Kohteita ei löytynyt hakusanalla "{search}".
            </p>
          )}
        </div>
      </div>
    </div>
  );
}