export type Employee = {
    id: string;
    name: string;
    role: string;
};

export type CleaningSite = {
    id: string;
    name: string;
    address: string;
};

export type Shift = {
    id: string;
    employeeId: string;
    siteId: string;
    date: string;
    startTime: string;
    endTime: string;
    service: CleaningService;
};

export type CleaningService =
  | "Ylläpitosiivous"
  | "Perusteellinen kotisiivous"
  | "Ikkunanpesu"
  | "Muutto- ja suursiivous";
