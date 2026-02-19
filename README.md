# Prueba Tecnica - Solucion Fullstack

Este repositorio contiene una solucion con:

- `backend/`: API REST en Express + TypeScript.
- `frontend/`: dashboard en React + TypeScript (Vite + Recharts).

Los datos de ventas se manejan como mock en memoria para el caso base.

## Como estructure la solucion

### Backend

- API en capas simples:
  - `routes`: endpoints de negocio (`/api/ventas`).
  - `utils`: validacion y logica de fechas.
  - `middleware`: manejo centralizado de errores y 404.
  - `data`: dataset mock de ventas.
- Endpoints implementados:
  - Total por region.
  - Filtro por rango de fechas.
  - Cliente con mayor monto acumulado.

### Frontend

- `App.tsx` concentra estado de filtros, carga de datos y render de componentes.
- Consumo de 3 endpoints para:
  - grafico de barras por region,
  - tarjeta de cliente top,
  - tabla de detalle de ventas.
- Estilos en `index.css` con layout responsive para desktop y mobile.

## Decisiones tecnicas tomadas

1. Express + TypeScript en backend para rapidez de implementacion y tipado.
2. Validacion de query params con `zod` para controlar formato `YYYY-MM-DD` y rango valido.
3. Middleware de error unico para respuestas consistentes (`400/404/500`).
4. React + Vite en frontend por simplicidad y experiencia de desarrollo rapida.
5. Recharts para visualizar agregados sin complejidad extra de D3.
6. Datos en memoria para foco en logica del challenge y no en infraestructura.

## Parte mas compleja

La parte mas sensible fue asegurar consistencia en validacion de fechas y errores entre backend y frontend:

- validar `from/to` correctamente,
- propagar mensajes de error utiles al frontend,
- mantener el estado de UI estable cuando una consulta falla.

## Tiempo total utilizado

Estimacion de tiempo de desarrollo manual 

- Total: **5 horas**
- Backend (rutas, validaciones, manejo de errores): 1.75 horas
- Frontend (integracion API, tabla, grafico, estados): 1.5 horas
- UI/UX (mejoras visuales y responsive): 1 horas
- Documentacion (README raiz, backend y frontend): 45 minutos

## Respuestas solicitadas

### 1) Como escalar esta solucion si los datos estuvieran en AWS S3

Propuesta de arquitectura:

1. Guardar datos en S3 en formato columnar (Parquet) y particionados por fecha (anio/mes/dia) y/o region.
2. Consultar con Athena (serverless SQL) en vez de leer archivos completos.
3. Exponer la API como capa stateless (ECS/Fargate o Lambda + API Gateway).
4. Agregar cache (Redis/ElastiCache) para consultas frecuentes.
5. Separar capa de acceso a datos (repository/service) para cambiar origen sin romper endpoints.
6. Agregar observabilidad (CloudWatch + trazas) para latencia, errores y costos por consulta.

### 2) Como optimizar si el volumen creciera 100 veces

1. Cambiar JSON/CSV a Parquet + compresion.
2. Particionar y podar datos por fecha para evitar scans completos.
3. Crear agregados/materializaciones para metricas frecuentes (total por region, top cliente).
4. Implementar cache por rango de fechas y invalidacion por ventana temporal.
5. Limitar payloads con paginacion en endpoints de detalle.
6. Ejecutar procesamiento incremental (ETL/ELT) para no recalcular todo.
7. Escalar horizontalmente la API y usar connection pooling si hay motor analitico intermedio.

### 3) Como asegurar la API frente a accesos no autorizados

1. Autenticacion con JWT/OAuth2 (integrado con IdP corporativo).
2. Autorizacion por roles (RBAC), por ejemplo `viewer`, `analyst`, `admin`.
3. API Gateway + WAF para rate limiting, bloqueo por IP y proteccion ante abuso.
4. HTTPS obligatorio y manejo de secretos en AWS Secrets Manager.
5. Rotacion de credenciales y politicas de minimo privilegio (IAM).
6. Auditoria de accesos (logs con usuario, endpoint, timestamp, resultado).
7. Validacion estricta de input para reducir riesgos de inyeccion y abuso.

## Ejecucion local

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```
