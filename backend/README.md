# Backend API - Reportes de Ventas

API REST construida con Express + TypeScript para consultar ventas desde un mock en memoria.

## Requisitos

- Node.js 18+
- npm

## Ejecutar proyecto

```bash
npm install
npm run dev
```

Build de produccion:

```bash
npm run build
npm start
```

Servidor por defecto: `http://localhost:4000`

## Estructura de rutas

- `GET /health`
- `GET /api/ventas`
- `GET /api/ventas/total-por-region`
- `GET /api/ventas/top-cliente`

Todos los endpoints de ventas aceptan filtros opcionales:

- `from=YYYY-MM-DD`
- `to=YYYY-MM-DD`

Regla de validacion:

- Si `from` y `to` existen, debe cumplirse `from <= to`.

## Endpoints

### 1) Healthcheck

`GET /health`

Respuesta:

```json
{
  "ok": true
}
```

### 2) Listado de ventas

`GET /api/ventas?from=2025-01-01&to=2025-02-28`

Respuesta:

```json
{
  "count": 5,
  "data": [
    {
      "cliente": "Empresa A",
      "monto": 150000,
      "fecha": "2025-01-10",
      "region": "Metropolitana"
    }
  ]
}
```

### 3) Total por region

`GET /api/ventas/total-por-region?from=2025-01-01&to=2025-02-28`

Respuesta:

```json
{
  "from": "2025-01-01",
  "to": "2025-02-28",
  "data": [
    { "region": "Metropolitana", "total": 699000 },
    { "region": "Valparaiso", "total": 230000 },
    { "region": "Biobio", "total": 180000 }
  ]
}
```

### 4) Cliente top por monto acumulado

`GET /api/ventas/top-cliente?from=2025-01-01&to=2025-02-28`

Respuesta:

```json
{
  "from": "2025-01-01",
  "to": "2025-02-28",
  "data": {
    "cliente": "Empresa D",
    "total": 450000
  }
}
```

Si no hay datos en el rango:

```json
{
  "error": "No hay ventas en ese rango."
}
```

## Manejo de errores

### Error de validacion de parametros (400)

Cuando `from` o `to` no cumplen formato `YYYY-MM-DD`, o `from > to`.

```json
{
  "error": "Validation error",
  "details": [
    {
      "code": "custom",
      "message": "Parametros invalidos. Use from/to como YYYY-MM-DD y from <= to.",
      "path": []
    }
  ]
}
```

### Ruta no encontrada (404)

```json
{
  "error": "Not found"
}
```

### Error interno (500)

```json
{
  "error": "Mensaje del error"
}
```

## Ejemplos rapidos con curl

```bash
curl http://localhost:4000/health
curl "http://localhost:4000/api/ventas?from=2025-01-01&to=2025-01-31"
curl "http://localhost:4000/api/ventas/total-por-region?from=2025-01-01&to=2025-02-28"
curl "http://localhost:4000/api/ventas/top-cliente?from=2025-01-01&to=2025-02-28"
```
