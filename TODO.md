# MandadosGO TODO

## Backend (completado)
- [x] API Express + Prisma + MySQL
- [x] Auth JWT + refresh token rotation
- [x] Roles (cliente/repartidor/admin)
- [x] Módulos users/orders
- [x] Pruebas E2E backend (18/18 OK)

## Frontend Auth Integration (completado)
- [x] Plan aprobado para integrar registro/login reales
- [x] Crear `src/services/api.ts` con `BASE_URL` configurable
- [x] Actualizar store para sesión real (token/refreshToken/user)
- [x] Reescribir `LoginScreen.tsx` con API real `/api/auth/login`
- [x] Reescribir `RegisterScreen.tsx` con API real `/api/auth/register`
- [x] Manejo de loading/errores + navegación

## Entrega final solicitada (en progreso)
- [x] Agregar método de pago `Nequi` en estado y pantalla de pagos
- [x] Asociar selección de destino con mapa (origen/destino + “Ver ruta”)
- [x] Mostrar resumen/ruta en `MapTrackingScreen`
- [x] Agregar logo + nombre “MandadosGo” en interfaz (Login, Register, Home)
- [ ] Testing crítico de los cambios nuevos (ruta + nequi + branding UI)
