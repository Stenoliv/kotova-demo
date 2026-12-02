"use client";

import { useEffect, useState } from "react";
import { Plus, CalendarDays, Users, ClipboardList } from "lucide-react";

import type { Employee, CleaningSite, Shift } from "@/types";
import AddShiftModal from "@/components/shifts/AddShiftModal";
import ShiftTable from "@/components/dashboard/ShiftTable";

type Props = {
  employees: Employee[];
  sites: CleaningSite[];
  initialShifts: Shift[];
};

export default function ShiftsPageClient({
  employees,
  sites,
  initialShifts,
}: Props) {
  const [shifts, setShifts] = useState<Shift[]>(initialShifts);
  const [selectedDate, setSelectedDate] = useState(
    initialShifts[0]?.date ?? "2026-12-01"
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Ladataan tallennetut työvuorot selaimesta.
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

  // Tallennetaan muutokset LocalStorageen.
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

  const workingEmployeeCount = new Set(
    dailyShifts.map((shift) => shift.employeeId)
  ).size;

  const availableEmployeeCount =
    employees.length - workingEmployeeCount;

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
        const exists = currentShifts.some(
          (shift) => shift.id === newShift.id
        );

        if (exists) {
          return currentShifts.map((shift) =>
            shift.id === newShift.id ? newShift : shift
          );
        }

        return [...currentShifts, newShift];
      });

      setSelectedDate(newShift.date);
      setEditingShift(null);

      return null;
    } catch {
      return "Palvelimeen ei saatu yhteyttä. Yritä uudelleen.";
    }
  }

  function handleDeleteShift(shiftId: string) {
    const confirmed = window.confirm(
      "Haluatko varmasti poistaa tämän työvuoron?"
    );

    if (!confirmed) return;

    setShifts((currentShifts) =>
      currentShifts.filter((shift) => shift.id !== shiftId)
    );
  }

  return (
    <div className="space-y-8 p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Työvuorot
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Hallitse työntekijöiden työvuoroja ja aikatauluja.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingShift(null);
            setIsModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Lisää työvuoro
        </button>
      </div>

      {/* Päivämäärän valinta */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
          <CalendarDays size={18} />
          Valitse tarkasteltava päivä
        </label>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
        />
      </div>

      {/* Päivän yhteenveto */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <ClipboardList className="text-blue-600" size={22} />
            <span className="text-sm text-gray-500">Työvuoroja</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {dailyShifts.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Users className="text-blue-600" size={22} />
            <span className="text-sm text-gray-500">
              Työskenteleviä
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {workingEmployeeCount}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Users className="text-green-600" size={22} />
            <span className="text-sm text-gray-500">Vapaana</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {availableEmployeeCount}
          </p>
        </div>
      </div>

      {/* Työvuorotaulukko */}
      <ShiftTable
        employees={employees}
        sites={sites}
        shifts={dailyShifts}
        onEdit={(shift) => {
          setEditingShift(shift);
          setIsModalOpen(true);
        }}
        onDelete={handleDeleteShift}
      />

      {isModalOpen && (
        <AddShiftModal
          employees={employees}
          sites={sites}
          initialShift={editingShift}
          initialDate={selectedDate}
          onClose={() => {
            setIsModalOpen(false);
            setEditingShift(null);
          }}
          onSave={handleSaveShift}
        />
      )}
    </div>
  );
}