export type Sale = {
  cliente: string;
  monto: number;
  fecha: string;
  region: string;
};

export type RegionTotal = {
  region: string;
  total: number;
};

export type TopCliente = {
  cliente: string;
  total: number;
};
