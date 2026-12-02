
import { z } from "zod";
import { validateShift } from "@/lib/validation";
import type { Shift } from "@/types";

const shiftSchema = z.object({
  id: z.string().min(1),
  employeeId: z.string().min(1),
  siteId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
});

const requestSchema = z.object({
  candidate: shiftSchema,
  existingShifts: z.array(shiftSchema),
});

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { message: "Työvuoron tiedot eivät ole kelvolliset." },
        { status: 400 }
      );
    }

    const { candidate, existingShifts } = parsed.data;

    const result = validateShift(
      candidate as Shift,
      existingShifts as Shift[]
    );

    if (!result.valid) {
      return Response.json(
        { message: result.message },
        { status: 409 }
      );
    }

    return Response.json({ valid: true });
  } catch {
    return Response.json(
      { message: "Pyyntöä ei voitu käsitellä." },
      { status: 400 }
    );
  }
}
