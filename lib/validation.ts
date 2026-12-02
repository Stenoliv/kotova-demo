import type { Shift } from "@/types";

type ValidationResult =
  | { valid: true }
  | { valid: false; message: string };

const REQUIRED_TRAVEL_MINUTES = 30;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function validateShift(
  candidate: Shift,
  existingShifts: Shift[]
): ValidationResult {
  const candidateStart = toMinutes(candidate.startTime);
  const candidateEnd = toMinutes(candidate.endTime);

  // 1. Vuoron päättymisen pitää olla aloituksen jälkeen.
  if (candidateStart >= candidateEnd) {
    return {
      valid: false,
      message: "Työvuoron päättymisajan täytyy olla aloitusajan jälkeen.",
    };
  }

  // 2. Tarkastellaan saman työntekijän saman päivän muita vuoroja.
  const employeeShifts = existingShifts.filter(
    (shift) =>
      shift.id !== candidate.id &&
      shift.employeeId === candidate.employeeId &&
      shift.date === candidate.date
  );

  for (const shift of employeeShifts) {
    const otherStart = toMinutes(shift.startTime);
    const otherEnd = toMinutes(shift.endTime);

    // Päällekkäiset vuorot eivät ole sallittuja.
    const overlaps =
      candidateStart < otherEnd && candidateEnd > otherStart;

    if (overlaps) {
      return {
        valid: false,
        message: `Työntekijällä on jo työvuoro klo ${shift.startTime}–${shift.endTime}.`,
      };
    }

    // Samassa kohteessa ei vaadita erillistä siirtymäaikaa.
    if (candidate.siteId === shift.siteId) {
      continue;
    }

    // Lasketaan vuorojen väliin jäävä aika.
    let gapMinutes: number;

    if (candidateStart >= otherEnd) {
      gapMinutes = candidateStart - otherEnd;
    } else {
      gapMinutes = otherStart - candidateEnd;
    }

    if (gapMinutes < REQUIRED_TRAVEL_MINUTES) {
      return {
        valid: false,
        message: `Työntekijälle pitää jäädä vähintään 30 minuuttia siirtymiseen kohteiden välillä. Vuorojen väliin jää nyt ${gapMinutes} minuuttia.`,
      };
    }
  }

  return { valid: true };
}