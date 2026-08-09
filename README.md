# Mini-Match — capacitación de stack

Introducción rápida al stack que vamos a estar utilizando en Cinematch: **NestJS + Prisma + PostgreSQL** (back) y **Vite + React + TS + Tailwind** (front).

Vamos a contruir un catálogo de películas con un botón de "like". Nada de usuarios, nada de auth, nada de tablas complicadas: eso lo vamos a ver durante el proyecto.

## 0. Antes de empezar

Mirá esto primero, en orden:

| # | Contenido | Link |
|---|---|---|
| 1 | Vite — por qué existe, HMR, env vars | [Vite explained](https://www.youtube.com/watch?v=B_H1DxOI6Xs) |
| 2 | NestJS — módulos, controllers, services, DI, DTOs + ValidationPipe | [NestJS crash course](https://www.youtube.com/watch?v=2gtiffE3__U) |
| 3 | Nest + Prisma — cómo conectarlos | [Using Prisma ORM with NestJS](https://www.prisma.io/docs/guides/frameworks/nestjs) |

## 1. Levantar la base

Corré el siguiente comando desde el root de este repositorio:

```bash
docker compose up -d
```

Esto levanta Postgres en `localhost:5432` con user/pass/db `minimatch` (ver `docker-compose.yml`).

## 2. Backend (`/backend`)

- [ ] Corré `nest new backend` + `npx prisma init`
- [ ] Copiá `backend/.env.example` a `backend/.env` (ya apunta a la db de arriba)
- [ ] Definí en `prisma/schema.prisma` un único modelo `Movie`:
  - `id` (autoincrement), `title`, `year`, `genre`, `synopsis`, `posterUrl` (strings/int), `likes` (int, default 0)
  - El seed en `prisma/seed.ts` ya está escrito para este shape — no lo edites, solo hacé que el schema matchee
- [ ] `npx prisma migrate dev`
- [ ] Agregá a `package.json`: `"prisma": { "seed": "ts-node prisma/seed.ts" }`, después corré `npx prisma db seed`. Esto va a inicializar los datos en la base.
- [ ] Implementá `MoviesModule` con `GET /movies` y `POST /movies` (DTO + `ValidationPipe` global) usando `PrismaService`. Este servicio es el que va a permitir al frontend obtener las películas.
- [ ] Creá un endpoint `PATCH /movies/:id/like` → debe incrementar `likes` utilizando el método `prisma.movie.update`
- [ ] Asegurate de que CORS esté habilitado para que el front (otro puerto) pueda pegarle

## 3. Frontend (`/frontend`, ~50 min)

- [ ] Corré `npm create vite@latest frontend -- --template react-ts` (usá esta carpeta)
- [ ] Copiá `frontend/.env.example` a `frontend/.env`
- [ ] Hacé un fetch a `${VITE_API_URL}/movies`, y en función de los datos obtenidos renderizá cards pra cada película. Contemplá loading y error state, es decir, asegurate que se muestre algo mientras cargan los datos (como un loader) y que haya un mensaje claro para el usuario en caso de error (por ejemplo, "Lo sentimos, no pudimos cargar las películas. Intente de nuevo más tarde").
- [ ] Agregá un botón de "like" por card que llame al endpoint `PATCH`.
- [ ] Utilizá Tailwind para darle un estilo refinado a la pantalla.

### Opcional

- Si tenés tiempo, podés intentar hacer que la pantalla funcione por interacción swipe: en lugar de muchas cards, una card está en pantalla. Al hacer swipe a la derecha, se toma la película como favorita. A la izquierda significa que no te interesa.
- Esto no es obligatorio, pero sirve como buen ejercicio para cuando empecemos con el proyecto.

## Qué NO hace falta hacer

Auth/JWT, relaciones entre entidades de base de datos, tests. No es el objetivo de este ejercicio — eso viene en el proyecto real.

## ¿Cómo sé si terminé?

- `docker compose up -d` + backend + frontend corren simultáneamente sin errores.
- El catálogo de 11 películas debe estar visible con poster, título, año, género, sinopsis
  - (Opcional, pero suma) Hacer que funcione por swipe
- Like funciona: clickear suma, persiste (recargar la página no lo resetea)
- Loading y error state visibles en el front (aunque sea simulando un error)
