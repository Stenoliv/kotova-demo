
import type { Employee, CleaningSite, Shift } from "@/types";

export const employees: Employee[] = [
  { id: "emp-1", name: "Anna Virtanen", role: "Siivooja" },
  { id: "emp-2", name: "Mikko Laine", role: "Siivooja" },
  { id: "emp-3", name: "Sara Niemi", role: "Tiimivastaava" },
  { id: "emp-4", name: "Janne Korhonen", role: "Siivooja" },
  { id: "emp-5", name: "Laura Mäkelä", role: "Siivooja" },
  { id: "emp-6", name: "Oskari Heikkinen", role: "Siivooja" },
];

export const sites: CleaningSite[] = [
  {
    id: "site-1",
    name: "Toimistotalo Aurora",
    address: "Esimerkkikatu 1",
  },
  {
    id: "site-2",
    name: "Kauppakeskus Forum",
    address: "Mallikatu 5",
  },
  {
    id: "site-3",
    name: "Hotelli Meridian",
    address: "Hotellitie 10",
  },
  {
    id: "site-4",
    name: "Liikuntakeskus Tempo",
    address: "Urheilukatu 8",
  },
];

export const shifts: Shift[] = [
  {
    id: "shift-1",
    employeeId: "emp-1",
    siteId: "site-1",
    date: "2026-12-01",
    startTime: "07:00",
    endTime: "10:00",
  },
  {
    id: "shift-2",
    employeeId: "emp-1",
    siteId: "site-2",
    date: "2026-12-01",
    startTime: "11:00",
    endTime: "13:00",
  },
  {
    id: "shift-3",
    employeeId: "emp-2",
    siteId: "site-2",
    date: "2026-12-01",
    startTime: "08:00",
    endTime: "12:00",
  },
  {
    id: "shift-4",
    employeeId: "emp-3",
    siteId: "site-3",
    date: "2026-12-01",
    startTime: "08:00",
    endTime: "14:00",
  },
  {
    id: "shift-5",
    employeeId: "emp-4",
    siteId: "site-4",
    date: "2026-12-01",
    startTime: "09:00",
    endTime: "13:00",
  },
  {
    id: "shift-6",
    employeeId: "emp-5",
    siteId: "site-1",
    date: "2026-12-01",
    startTime: "14:00",
    endTime: "17:00",
  },
];
