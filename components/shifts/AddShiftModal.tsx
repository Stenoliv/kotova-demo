
"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Employee, CleaningSite, Shift, CleaningService } from "@/types";

type AddShiftModalProps = {
  employees: Employee[];
  sites: CleaningSite[];
  onClose: () => void;
  onSave: (shift: Shift) => Promise<string | null>;
  initialShift?: Shift | null;
  initialDate?: string | null;
};

export default function AddShiftModal({
  employees,
  sites,
  onClose,
  onSave,
  initialShift,
  initialDate,
}: AddShiftModalProps) {
    const [employeeId, setEmployeeId] = useState(
        initialShift?.employeeId ?? ""
    );
    const [siteId, setSiteId] = useState(
        initialShift?.siteId ?? ""
    );
    const [service, setService] = useState<CleaningService>(
      initialShift?.service ?? "Ylläpitosiivous"
    );
    const [date, setDate] = useState(
    initialShift?.date ?? initialDate ?? "2026-12-01"
    );
    const [startTime, setStartTime] = useState(
        initialShift?.startTime ?? "08:00"
    );
    const [endTime, setEndTime] = useState(
        initialShift?.endTime ?? "12:00"
    );
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setIsSaving(true);

    const shift: Shift = {
      id: initialShift?.id ?? crypto.randomUUID(),
      employeeId,
      siteId,
      date,
      startTime,
      endTime,
      service,
    };

    try {
      const validationError = await onSave(shift);

      if (validationError) {
        setError(validationError);
        return;
      }

      onClose();
    } finally {
      setIsSaving(false);
    }
  }

  const isEditing = Boolean(initialShift);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {isEditing ? "Muokkaa työvuoroa" : "Lisää työvuoro"}
            </h2>
            <p className="text-sm text-gray-500">
              Määrittele työntekijän työvuoro.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Työntekijä
            </label>

            <select
              required
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900"
            >
              <option value="">Valitse työntekijä</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Siivouskohde
            </label>

            <select
              required
              value={siteId}
              onChange={(e) => setSiteId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900"
            >
              <option value="">Valitse kohde</option>
              {sites.map((site) => (
                <option key={site.id} value={site.id}>
                  {site.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Työtyyppi
            </label>

            <select
              required
              value={service}
              onChange={(e) => setService(e.target.value as CleaningService)}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900"
            >
              <option value="Ylläpitosiivous">Ylläpitosiivous</option>
              <option value="Perusteellinen kotisiivous">
                Perusteellinen kotisiivous
              </option>
              <option value="Ikkunanpesu">Ikkunanpesu</option>
              <option value="Muutto- ja suursiivous">
                Muutto- ja suursiivous
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Päivämäärä
            </label>

            <input
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Alkaa
              </label>

              <input
                required
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Päättyy
              </label>

              <input
                required
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Peruuta
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {isSaving
                ? "Tallennetaan..."
                : isEditing
                  ? "Tallenna muutokset"
                  : "Lisää työvuoro"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
