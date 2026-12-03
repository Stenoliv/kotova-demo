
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
    name: "Virtasen perhe",
    address: "Mannerheimintie 42, Helsinki",
  },
  {
    id: "site-2",
    name: "Laineen koti",
    address: "Hämeentie 18, Helsinki",
  },
  {
    id: "site-3",
    name: "Niemen perhe",
    address: "Tehtaankatu 12, Helsinki",
  },
  {
    id: "site-4",
    name: "Korhosen koti",
    address: "Runeberginkatu 25, Helsinki",
  },
  {
    id: "site-5",
    name: "Mäkelän perhe",
    address: "Kalliontie 8, Helsinki",
  },
  {
    id: "site-6",
    name: "Koskisen koti",
    address: "Lauttasaarentie 16, Helsinki",
  },
  {
    id: "site-7",
    name: "Lehtosen perhe",
    address: "Töölönkatu 31, Helsinki",
  },
  {
    id: "site-8",
    name: "Heikkisen koti",
    address: "Porthaninkatu 6, Helsinki",
  },
  {
    id: "site-9",
    name: "Virtanen & Co.",
    address: "Eerikinkatu 9, Helsinki",
  },
];



const shiftTemplates = [
  {
    employeeOffset: 0,
    siteOffset: 0,
    startTime: "08:00",
    endTime: "11:00",
    service: "Ylläpitosiivous",
  },
  {
    employeeOffset: 1,
    siteOffset: 1,
    startTime: "08:00",
    endTime: "12:00",
    service: "Perusteellinen kotisiivous",
  },
  {
    employeeOffset: 2,
    siteOffset: 2,
    startTime: "09:00",
    endTime: "12:00",
    service: "Ylläpitosiivous",
  },
  {
    employeeOffset: 3,
    siteOffset: 3,
    startTime: "09:00",
    endTime: "13:00",
    service: "Ikkunanpesu",
  },
  {
    employeeOffset: 4,
    siteOffset: 4,
    startTime: "10:00",
    endTime: "13:00",
    service: "Ylläpitosiivous",
  },
  {
    employeeOffset: 5,
    siteOffset: 5,
    startTime: "12:00",
    endTime: "16:00",
    service: "Muutto- ja suursiivous",
  },
  {
    employeeOffset: 6,
    siteOffset: 6,
    startTime: "12:00",
    endTime: "15:00",
    service: "Perusteellinen kotisiivous",
  },
  {
    employeeOffset: 7,
    siteOffset: 7,
    startTime: "13:00",
    endTime: "17:00",
    service: "Ikkunanpesu",
  },
  {
    employeeOffset: 8,
    siteOffset: 8,
    startTime: "14:00",
    endTime: "18:00",
    service: "Ylläpitosiivous",
  },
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
    service: template.service,
  }));
}).flat();

