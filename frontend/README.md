# Frontend - Reportes de Ventas

Aplicacion React + TypeScript + Vite que consume la API de ventas y muestra:

- Filtro por rango de fechas
- Total por region en grafico de barras
- Cliente top por monto acumulado
- Tabla de ventas en detalle

## Requisitos

- Node.js 18+
- npm
- Backend corriendo en `http://localhost:4000`

## Ejecutar proyecto

```bash
npm install
npm run dev
```

Abrir en navegador:

- `http://localhost:5173`

Build de produccion:

```bash
npm run build
npm run preview
```

## Estructura principal

- `src/App.tsx`: pantalla principal, estado, fetch y render.
- `src/types.ts`: tipos TS (`Sale`, `RegionTotal`, `TopCliente`).
- `src/index.css`: estilos globales y layout del dashboard.
- `src/main.tsx`: bootstrap de React.

## Como funciona

La aplicacion usa `API_BASE = "http://localhost:4000"` y consulta 3 endpoints:

1. `GET /api/ventas/total-por-region?from=YYYY-MM-DD&to=YYYY-MM-DD`
2. `GET /api/ventas/top-cliente?from=YYYY-MM-DD&to=YYYY-MM-DD`
3. `GET /api/ventas?from=YYYY-MM-DD&to=YYYY-MM-DD`

Flujo:

1. Al cargar la pagina (`useEffect`), se ejecuta `load()`.
2. `load()` arma query string con `from` y `to`.
3. Se llaman los 3 endpoints.
4. Se actualizan estados:
   - `totals` para grafico
   - `top` para tarjeta de cliente top
   - `ventas` para tabla
5. Si hay error:
   - se limpia la data
   - se muestra alerta de error en pantalla

## Estados de UI

- `loading`: deshabilita boton y muestra `Cargando...`
- `error`: muestra alerta con el mensaje recibido
- `ventas.length === 0`: muestra fila `No hay ventas en el rango seleccionado`

## Tipos de datos (frontend)

`Sale`

```ts
{
  cliente: string;
  monto: number;
  fecha: string;
  region: string;
}
```

`RegionTotal`

```ts
{
  region: string;
  total: number;
}
```

`TopCliente`

```ts
{
  cliente: string;
  total: number;
}
```

## Integracion con backend

- El frontend espera que el backend tenga CORS habilitado.
- Si cambias host o puerto del backend, actualiza `API_BASE` en `src/App.tsx`.

## Troubleshooting rapido

1. Error de red al consultar API:
   - Verifica backend activo en `http://localhost:4000/health`.
2. Pantalla sin datos:
   - Revisa rango de fechas (`from` / `to`).
3. CORS:
   - Verifica que backend tenga `app.use(cors())`.
