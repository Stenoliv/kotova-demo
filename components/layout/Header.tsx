
"use client";

import { Bell, X} from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const [today, setToday] = useState("");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  useEffect(() => {
    const formattedDate = new Date().toLocaleDateString("fi-FI", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    setToday(formattedDate);
  }, []);

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Yleiskatsaus
        </h2>

        <p className="mt-1 text-sm capitalize text-gray-500">
          {today || "Ladataan päivämäärää..."}
        </p>
      </div>

      <div className="relative">
  <button
    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
    className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
    aria-label="Ilmoitukset"
  >
    <Bell size={20} />
  </button>

  {isNotificationsOpen && (
    <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">
          Ilmoitukset
        </h3>

        <button
          onClick={() => setIsNotificationsOpen(false)}
          className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Sulje ilmoitukset"
        >
          <X size={18} />
        </button>
      </div>

      <div className="py-5 text-center">
        <Bell size={26} className="mx-auto mb-2 text-gray-300" />

        <p className="text-sm font-medium text-gray-700">
          Ei uusia ilmoituksia
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Kaikki on ajan tasalla.
        </p>
      </div>
    </div>
  )}
</div>
    </header>
  );
}
