
import type { Employee, CleaningSite, Shift } from "@/types";

export const employees: Employee[] = [
  { id: "emp-1", name: "Anna Virtanen", role: "Siivooja" },
  { id: "emp-2", name: "Mikko Laine", role: "Siivooja" },
  { id: "emp-3", name: "Sara Niemi", role: "Tiimivastaava" },
  { id: "emp-4", name: "Janne Korhonen", role: "Siivooja" },
  { id: "emp-5", name: "Laura Mäkelä", role: "Siivooja" },
  { id: "emp-6", name: "Oskari Heikkinen", role: "Siivooja" },
  { id: "emp-7", name: "Eeva Koskinen", role: "Siivooja" },
  { id: "emp-8", name: "Tommi Niinimäki", role: "Siivooja" },
  { id: "emp-9", name: "Liisa Lehtonen", role: "Tiimivastaava" },
  { id: "emp-10", name: "Juhani Marttinen", role: "Siivooja" },
  { id: "emp-11", name: "Sanna Virtanen", role: "Siivooja" },
  { id: "emp-12", name: "Antti Kallio", role: "Siivooja" },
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
  {
    id: "site-5",
    name: "Töölön kirjasto",
    address: "Kirjastokatu 3",
  },
  {
    id: "site-6",
    name: "Palosaaren Lukio",
    address: "Lukionkatu 12",
  },
  {
    id: "site-7",
    name: "Helsingin Yliopisto",
    address: "Yliopistokatu 112",
  },
  {
    id: "site-8",
    name: "Hoitokeskus Kallio",
    address: "Kalliokatu 7",
  },
  {
    id: "site-9",
    name: "Ravintola Sampo",
    address: "Ravintolakatu 18",
  },
];


const shiftTemplates = [
  { employeeOffset: 0, siteOffset: 0, startTime: "06:00", endTime: "09:00" },
  { employeeOffset: 1, siteOffset: 1, startTime: "07:00", endTime: "11:00" },
  { employeeOffset: 2, siteOffset: 2, startTime: "08:00", endTime: "12:00" },
  { employeeOffset: 3, siteOffset: 3, startTime: "09:00", endTime: "13:00" },
  { employeeOffset: 4, siteOffset: 4, startTime: "10:00", endTime: "14:00" },
  { employeeOffset: 5, siteOffset: 5, startTime: "12:00", endTime: "16:00" },
  { employeeOffset: 6, siteOffset: 6, startTime: "13:00", endTime: "17:00" },
  { employeeOffset: 7, siteOffset: 7, startTime: "14:00", endTime: "18:00" },
  { employeeOffset: 8, siteOffset: 8, startTime: "11:00", endTime: "15:00" },
] as const;

// Luodaan demotyövuorot jokaiselle päivälle 1.–23.12.2026.
export const shifts: Shift[] = Array.from({ length: 23 }, (_, dayIndex) => {
  const day = dayIndex + 1;
  const date = `2026-12-${String(day).padStart(2, "0")}`;

  return shiftTemplates.map((template, slotIndex) => ({
    id: `shift-${date}-${slotIndex + 1}`,
    employeeId:
      employees[(template.employeeOffset + dayIndex) % employees.length].id,
    siteId:
      sites[(template.siteOffset + dayIndex) % sites.length].id,
    date,
    startTime: template.startTime,
    endTime: template.endTime,
  }));
}).flat();

