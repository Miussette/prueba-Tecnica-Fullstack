export type Sale = {
  cliente: string;
  monto: number;
  fecha: string; // YYYY-MM-DD
  region: string;
};

export const sales: Sale[] = [
  { cliente: "Empresa A", monto: 150000, fecha: "2025-01-10", region: "Metropolitana" },
  { cliente: "Empresa B", monto: 230000, fecha: "2025-01-12", region: "Valparaíso" },
  { cliente: "Empresa C", monto: 99000,  fecha: "2025-01-15", region: "Metropolitana" },
  { cliente: "Empresa A", monto: 180000, fecha: "2025-02-02", region: "Biobío" },
  { cliente: "Empresa D", monto: 450000, fecha: "2025-02-10", region: "Metropolitana" }
];
