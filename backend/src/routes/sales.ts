import { Router } from "express";
import { sales } from "../data/sales";
import { dateRangeSchema, inRange } from "../utils/date";

export const salesRouter = Router();

/**
 * GET /api/ventas?from=YYYY-MM-DD&to=YYYY-MM-DD
 * Devuelve ventas (filtradas si aplica) - útil para frontend.
 */
salesRouter.get("/", (req, res) => {
  const parsed = dateRangeSchema.parse({ from: req.query.from, to: req.query.to });
  const filtered = sales.filter(s => inRange(s.fecha, parsed.from, parsed.to));
  res.json({ count: filtered.length, data: filtered });
});

/**
 * GET /api/ventas/total-por-region?from=&to=
 * Devuelve sumatoria de monto agrupado por región.
 */
salesRouter.get("/total-por-region", (req, res) => {
  const parsed = dateRangeSchema.parse({ from: req.query.from, to: req.query.to });
  const filtered = sales.filter(s => inRange(s.fecha, parsed.from, parsed.to));

  const totals = filtered.reduce<Record<string, number>>((acc, s) => {
    acc[s.region] = (acc[s.region] ?? 0) + s.monto;
    return acc;
  }, {});

  const result = Object.entries(totals)
    .map(([region, total]) => ({ region, total }))
    .sort((a, b) => b.total - a.total);

  res.json({ from: parsed.from ?? null, to: parsed.to ?? null, data: result });
});

/**
 * GET /api/ventas/top-cliente?from=&to=
 * Devuelve el cliente con mayor monto acumulado (y el total).
 */
salesRouter.get("/top-cliente", (req, res) => {
  const parsed = dateRangeSchema.parse({ from: req.query.from, to: req.query.to });
  const filtered = sales.filter(s => inRange(s.fecha, parsed.from, parsed.to));

  if (filtered.length === 0) {
    return res.status(404).json({ error: "No hay ventas en ese rango." });
  }

  const totalsByClient = filtered.reduce<Record<string, number>>((acc, s) => {
    acc[s.cliente] = (acc[s.cliente] ?? 0) + s.monto;
    return acc;
  }, {});

  let topCliente = "";
  let topTotal = -Infinity;

  for (const [cliente, total] of Object.entries(totalsByClient)) {
    if (total > topTotal) {
      topTotal = total;
      topCliente = cliente;
    }
  }

  res.json({
    from: parsed.from ?? null,
    to: parsed.to ?? null,
    data: { cliente: topCliente, total: topTotal }
  });
});
