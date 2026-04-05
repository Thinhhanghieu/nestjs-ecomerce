# CLAUDE.md

This file provides guidance to Claude Opus (claude.ai/code) when working with code in this repository.

## Project Overview

This is a monorepo with three independent workspaces (TypeScript throughout, npm per workspace):

- `backend/` — NestJS REST API (main focus)
- `admin/` — React + Vite admin dashboard SPA
- `storefront/` — Next.js customer-facing storefront (Pages Router, Next.js 16)

## Backend Architecture

**Stack**: NestJS 11, Prisma 6, PostgreSQL, Redis (ioredis), JWT/Passport auth

**Entry point**: `backend/src/main.ts` — app is mounted at `/api` prefix, Swagger docs at `/api/docs`

**Database**: PostgreSQL via Prisma ORM. Schema at `backend/prisma/schema.prisma`. Run migrations before starting:
```
cd backend && npm run db:migrate && npm run db:seed
```

**Docker infrastructure** (PostgreSQL 16 + Redis 7):
```
docker compose -f backend/docker-compose.yml up -d
```

**Prisma patterns**:
- `PrismaService` is `@Global()` — available in all modules without explicit import
- All Prisma queries go through services (standard NestJS DI pattern)
- DTOs use `class-validator` + `@nestjs/swagger` `@ApiProperty`

### Backend Modules (`backend/src/modules/`)

14 feature modules following the same pattern: `*.module.ts` + `*.service.ts` + `*.controller.ts` + `dto/`

| Module | Responsibility |
|---|---|
| `auth/` | JWT access/refresh tokens, Google OAuth, guards/strategies, `@CurrentUser()` decorator |
| `users/` | User CRUD, profile management |
| `vendors/` | Vendor/shop profiles |
| `categories/` | Hierarchical category tree (self-referencing) |
| `products/` | Products with variants, images, tags, ratings |
| `inventory/` | Stock tracking per variant |
| `cart/` | One cart per user |
| `wishlist/` | One wishlist per user |
| `orders/` | Order lifecycle with status history |
| `payments/` | VNPay, Stripe, MoMo, COD, BANK_TRANSFER |
| `coupons/` | PERCENTAGE, FIXED_AMOUNT, FREE_SHIPPING |
| `reviews/` | Product reviews with verified purchase flag |
| `notifications/` | In-app notifications |
| `uploads/` | Cloudinary file uploads |

### Authentication Flow

- **Access token**: 15-min expiry, Bearer in `Authorization` header, validated by `JwtStrategy`
- **Refresh token**: 7-day expiry, sent in request body to `/auth/refresh`, validated by `JwtRefreshStrategy`
- Tokens stored: access is stateless (JWT), refresh is stored hashed in `User.refreshToken`
- Roles: `SUPER_ADMIN`, `ADMIN`, `VENDOR`, `CUSTOMER` — enforced via `@Roles()` decorator + `RolesGuard`

### Testing

- Unit tests: `*.spec.ts` files in `backend/src/`
  ```
  cd backend && npm run test
  cd backend && npm run test -- users.service.spec.ts  # single file
  ```
- E2E tests: `*.e2e-spec.ts` files, configured in `backend/test/`
  ```
  cd backend && npm run test:e2e
  ```

## Common Commands

### Backend
```bash
cd backend
npm run start:dev      # dev server with watch
npm run start:prod     # production (dist/main.js)
npm run build          # nest build
npm run lint -- --fix  # ESLint with auto-fix
npm run db:migrate     # prisma migrate dev
npm run db:seed        # seed database
npm run db:studio      # prisma studio (GUI)
npm run db:reset       # reset + migrate + seed
npm run prisma:generate
npm run format         # prettier write
```

### Admin
```bash
cd admin
npm run dev            # vite dev server
npm run build          # tsc + vite build
npm run lint -- --fix
```

### Storefront
```bash
cd storefront
npm run dev            # next dev
npm run build          # next build
```

## Environment Variables

All required vars are documented in `backend/.env.example`. Key variables:
- `DATABASE_URL` — PostgreSQL connection string
- `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET`
- `CLIENT_URL` — frontend origin (for CORS)
- Payment providers: `STRIPE_SECRET_KEY`, `VNPAY_*`, `MAIL_*`, `CLOUDINARY_*`, `GOOGLE_CLIENT_ID`

## Seed Data Credentials

| Role | Email | Password |
|---|---|---|
| Super Admin | admin@eshop.com | Admin@123 |
| Vendor | atelier@eshop.com | Vendor@123 |
| Vendor | nordic@eshop.com | Vendor@123 |
| Vendor | artisan@eshop.com | Vendor@123 |
| Customer | anya@mail.com | Customer@123 |
| Customer | felix@mail.com | Customer@123 |
| Customer | sofia@mail.com | Customer@123 |
| Customer | liam@mail.com | Customer@123 |

## Admin Frontend Notes

- React Router v7, React 19
- Auth: token stored as `admin_token` in `localStorage`, axios interceptor in `src/api/client.ts` adds Bearer header
- API modules in `src/api/` make requests to `http://localhost:3000/api`

## Storefront Notes

- Uses **Next.js Pages Router** (not App Router) — `src/pages/` structure
- See `storefront/AGENTS.md` for important warnings about Next.js 16 breaking changes
- `src/api/` directory is empty (not yet implemented)

## VS Code Debug

Backend debug config at `backend/.vscode/launch.json` — Node.js attach on port 9229 with source maps.
