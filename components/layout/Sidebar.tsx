
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Building2,
  X,
  UserRound,
  ShieldCheck,
  Settings,
  ChevronUp,
  ChevronDown,
  LogOut,
} from "lucide-react";

const navigation = [
  { label: "Yleiskatsaus", icon: LayoutDashboard, href: "/" },
  { label: "Työvuorot", icon: CalendarDays, href: "/shifts" },
  { label: "Työntekijät", icon: Users, href: "/employees" },
  { label: "Siivouskohteet", icon: Building2, href: "/sites" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-gray-200 bg-white p-5">
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-xl font-bold text-gray-900">Kotova</h1>
        <p className="text-sm text-gray-500">
          Workforce management
        </p>
      </div>

      {/* Navigaatio */}
      <nav className="flex flex-col gap-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          const className = `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
            isActive
              ? "bg-blue-50 text-blue-700"
              : "text-gray-600 hover:bg-gray-50"
          }`;

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={className}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Käyttäjäprofiili */}
      <div className="relative mt-auto border-t border-gray-200 pt-4">
        <button
          type="button"
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          aria-expanded={isProfileOpen}
          className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-gray-50"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
            TJ
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-900">
              Työnjohtaja
            </p>
            <p className="text-xs text-gray-500">
              Demo-käyttäjä
            </p>
          </div>

          {isProfileOpen ? (
            <ChevronDown size={17} className="text-gray-400" />
          ) : (
            <ChevronUp size={17} className="text-gray-400" />
          )}
        </button>

        {/* Profiili-ikkuna */}
        {isProfileOpen && (
          <div className="absolute bottom-full left-0 z-50 mb-3 w-full rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">
                Käyttäjäprofiili
              </h2>

              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                aria-label="Sulje profiili"
                className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={17} />
              </button>
            </div>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-blue-700">
                TJ
              </div>

              <div>
                <p className="font-semibold text-gray-900">
                  Työnjohtaja
                </p>
                <p className="text-xs text-gray-500">
                  Demo-käyttäjä
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-gray-100 py-4">
              <div className="flex items-start gap-3">
                <UserRound size={17} className="mt-0.5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Käyttäjänimi</p>
                  <p className="text-sm font-medium text-gray-800">
                    Työnjohtaja
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck size={17} className="mt-0.5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Rooli</p>
                  <p className="text-sm font-medium text-gray-800">
                    Pääkäyttäjä
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Settings size={17} className="mt-0.5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Käyttöoikeudet</p>
                  <p className="text-sm font-medium text-gray-800">
                    Työvuorojen ja työntekijöiden hallinta
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-medium text-green-700">
                Tili aktiivinen – demotila
              </span>
            </div>

            <p className="mt-3 text-center text-xs text-gray-400">
              Kotova Workforce Management
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
