# MandadosGO Backend (Express + MySQL + Prisma)

## 1) Setup

1. Copiar variables de entorno:
```bash
cp .env.example .env
```

2. Editar `.env` con tus credenciales de MySQL.

3. Instalar dependencias:
```bash
npm install
```

4. Generar cliente Prisma:
```bash
npm run prisma:generate
```

5. Crear migración inicial:
```bash
npm run prisma:migrate -- --name init
```

6. Levantar servidor:
```bash
npm run dev
```

API base: `http://localhost:4000`

---

## 2) Endpoints

### Health
- `GET /health`

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `GET /api/auth/me` (Bearer token)

### Users
- `GET /api/users/me` (Bearer token)
- `GET /api/users` (solo ADMIN)

### Orders
- `POST /api/orders` (CLIENTE/ADMIN)
- `GET /api/orders` (CLIENTE/REPARTIDOR/ADMIN)
- `PATCH /api/orders/:id/assign` (REPARTIDOR/ADMIN)
- `PATCH /api/orders/:id/status` (CLIENTE/REPARTIDOR/ADMIN)

---

## 3) Ejemplos curl

### Register
```bash
curl -X POST http://localhost:4000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"fullName\":\"Juan Perez\",\"email\":\"juan@test.com\",\"password\":\"123456\",\"role\":\"CLIENTE\"}"
```

### Login
```bash
curl -X POST http://localhost:4000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"juan@test.com\",\"password\":\"123456\"}"
```

### Crear orden (usar ACCESS_TOKEN)
```bash
curl -X POST http://localhost:4000/api/orders ^
  -H "Authorization: Bearer ACCESS_TOKEN" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Comprar medicina\",\"pickupAddress\":\"Farmacia Central\",\"deliveryAddress\":\"Calle 123\",\"estimatedPrice\":12.5}"
```

### Listar órdenes
```bash
curl -X GET http://localhost:4000/api/orders ^
  -H "Authorization: Bearer ACCESS_TOKEN"
```

---

## 4) Notas

- Roles soportados: `CLIENTE`, `REPARTIDOR`, `ADMIN`.
- Este backend es base sólida MVP para conectar React Native.
- Chat realtime y tracking GPS en vivo se pueden añadir con Socket.IO en una siguiente fase.
