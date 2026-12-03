
import { describe, it, expect } from "vitest";
import { validateShift } from "./validation";
import type { Shift } from "@/types";

const candidate: Shift = {
  id: "new-shift",
  employeeId: "emp-1",
  siteId: "site-1",
  date: "2026-12-02",
  startTime: "10:00",
  endTime: "12:00",
  service: "Ylläpitosiivous",
};

function makeExistingShift(
  overrides: Partial<Shift> = {}
): Shift {
  return {
    id: "existing-shift",
    employeeId: "emp-1",
    siteId: "site-2",
    date: "2026-12-02",
    startTime: "08:00",
    endTime: "09:30",
    service: "Ylläpitosiivous",
    ...overrides,
  };
}

describe("validateShift", () => {
  it("hyväksyy työvuoron, kun työntekijällä ei ole muita vuoroja", () => {
    expect(validateShift(candidate, [])).toEqual({ valid: true });
  });

  it("hylkää vuoron, jos päättymisaika on ennen aloitusaikaa", () => {
    const invalidShift = {
      ...candidate,
      startTime: "12:00",
      endTime: "10:00",
    };

    expect(validateShift(invalidShift, [])).toMatchObject({
      valid: false,
    });
  });

  it("hylkää päällekkäiset työvuorot", () => {
    const existing = makeExistingShift({
      startTime: "11:00",
      endTime: "13:00",
    });

    expect(validateShift(candidate, [existing])).toMatchObject({
      valid: false,
    });
  });

  it("hyväksyy peräkkäiset vuorot samassa kohteessa ilman siirtymäaikaa", () => {
    const existing = makeExistingShift({
      siteId: "site-1",
      startTime: "08:00",
      endTime: "10:00",
    });

    expect(validateShift(candidate, [existing])).toEqual({
      valid: true,
    });
  });

  it("hylkää eri kohteiden vuorot, jos siirtymäaikaa on vain 29 minuuttia", () => {
    const existing = makeExistingShift({
      startTime: "08:00",
      endTime: "09:31",
    });

    expect(validateShift(candidate, [existing])).toMatchObject({
      valid: false,
    });
  });

  it("hyväksyy eri kohteiden vuorot, kun siirtymäaikaa on 30 minuuttia", () => {
    const existing = makeExistingShift({
      startTime: "08:00",
      endTime: "09:30",
    });

    expect(validateShift(candidate, [existing])).toEqual({
      valid: true,
    });
  });

  it("tarkistaa siirtymäajan myös silloin, kun uusi vuoro on ajallisesti ensin", () => {
    const existing = makeExistingShift({
      startTime: "12:29",
      endTime: "14:00",
    });

    expect(validateShift(candidate, [existing])).toMatchObject({
      valid: false,
    });
  });

  it("ei estä vuoroa, joka on eri päivänä", () => {
    const existing = makeExistingShift({
      date: "2026-12-03",
      startTime: "10:00",
      endTime: "14:00",
    });

    expect(validateShift(candidate, [existing])).toEqual({
      valid: true,
    });
  });

  it("ei estä toisen työntekijän samanaikaista vuoroa", () => {
    const existing = makeExistingShift({
      employeeId: "emp-2",
      startTime: "10:00",
      endTime: "14:00",
    });

    expect(validateShift(candidate, [existing])).toEqual({
      valid: true,
    });
  });

  it("ei vertaa muokattavaa vuoroa itseensä", () => {
    const existing = {
      ...candidate,
    };

    expect(validateShift(candidate, [existing])).toEqual({
      valid: true,
    });
  });
});
