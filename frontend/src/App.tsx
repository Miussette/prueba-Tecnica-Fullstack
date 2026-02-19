import { useCallback, useEffect, useMemo, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { RegionTotal, Sale, TopCliente } from "./types";

const API_BASE = "http://localhost:4000";

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error ? String(data.error) : "Error";
    throw new Error(msg);
  }
  return data as T;
}

function formatCLP(value: number): string {
  return `$${value.toLocaleString("es-CL")}`;
}

export default function App() {
  const [from, setFrom] = useState("2025-01-01");
  const [to, setTo] = useState("2025-02-28");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totals, setTotals] = useState<RegionTotal[]>([]);
  const [top, setTop] = useState<TopCliente | null>(null);
  const [ventas, setVentas] = useState<Sale[]>([]);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    return params.toString();
  }, [from, to]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const totalsRes = await fetchJSON<{ data: RegionTotal[] }>(
        `${API_BASE}/api/ventas/total-por-region?${query}`
      );
      const topRes = await fetchJSON<{ data: TopCliente }>(
        `${API_BASE}/api/ventas/top-cliente?${query}`
      );
      const ventasRes = await fetchJSON<{ data: Sale[] }>(`${API_BASE}/api/ventas?${query}`);

      setTotals(totalsRes.data);
      setTop(topRes.data);
      setVentas(ventasRes.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error desconocido");
      setTotals([]);
      setTop(null);
      setVentas([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="page">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />

      <main className="layout">
        <header className="hero">
          <p className="eyebrow">Dashboard interno</p>
          <h1>Reportes de Ventas</h1>
          <p className="subtitle">
            Consulta simple desde Data Lake (mock en memoria). Filtra por rango y revisa
            totales por region.
          </p>
        </header>

        <section className="filters-card">
          <div className="filter-grid">
            <label className="field">
              <span>Desde</span>
              <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
            </label>

            <label className="field">
              <span>Hasta</span>
              <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
            </label>

            <button className="btn-primary" onClick={load} disabled={loading}>
              {loading ? "Cargando..." : "Consultar"}
            </button>
          </div>

          {top && (
            <div className="top-card">
              <div className="top-label">Cliente con mayor monto acumulado</div>
              <div className="top-name">{top.cliente}</div>
              <div className="top-total">{formatCLP(top.total)}</div>
            </div>
          )}
        </section>

        {error && (
          <div className="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        <section className="content-grid">
          <article className="panel">
            <h2>Total por Region</h2>
            <div className="chart-wrap">
              <ResponsiveContainer>
                <BarChart data={totals} margin={{ top: 6, right: 12, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0f766e" />
                      <stop offset="100%" stopColor="#164e63" />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="region" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #d6dde8",
                      background: "rgba(255,255,255,0.96)"
                    }}
                    formatter={(value: number | string | undefined) =>
                      formatCLP(typeof value === "number" ? value : Number(value || 0))
                    }
                  />
                  <Bar dataKey="total" radius={[8, 8, 0, 0]} fill="url(#barGradient)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="panel">
            <h2>Ventas (detalle)</h2>
            <div className="table-wrap">
              <table className="sales-table">
                <thead>
                  <tr>
                    {["Fecha", "Cliente", "Region", "Monto"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ventas.map((v, idx) => (
                    <tr key={idx}>
                      <td>{v.fecha}</td>
                      <td>{v.cliente}</td>
                      <td>{v.region}</td>
                      <td>{formatCLP(v.monto)}</td>
                    </tr>
                  ))}
                  {ventas.length === 0 && (
                    <tr>
                      <td colSpan={4} className="empty-row">
                        No hay ventas en el rango seleccionado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        <p className="tip">Tip: prueba rangos como 2025-01-01 a 2025-01-31 para ver cambios.</p>
      </main>
    </div>
  );
}
