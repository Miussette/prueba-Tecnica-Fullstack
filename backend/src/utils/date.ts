import { z } from "zod";

export const dateRangeSchema = z.object({
  from: z.string().optional(),
  to: z.string().optional(),
}).refine((v) => {
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  if (v.from && !iso.test(v.from)) return false;
  if (v.to && !iso.test(v.to)) return false;
  if (v.from && v.to) return v.from <= v.to;
  return true;
}, { message: "Parámetros inválidos. Use from/to como YYYY-MM-DD y from <= to." });

export function inRange(date: string, from?: string, to?: string): boolean {
  if (from && date < from) return false;
  if (to && date > to) return false;
  return true;
}
