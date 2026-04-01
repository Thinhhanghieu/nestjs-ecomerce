# CLAUDE.md - E-Commerce NestJS Project

## Project Overview
- **Type:** Full-stack e-commerce platform
- **Backend:** NestJS + Prisma ORM + PostgreSQL
- **Frontend Admin:** React + TypeScript + Vite + React Router v6
- **Frontend Storefront:** Next.js (App Router)

## Tech Stack Conventions

### Backend (NestJS)
- **Pattern:** Service-based (Controller -> Service -> Prisma)
- **Database:** Prisma ORM, PostgreSQL
- **Auth:** JWT (access token + refresh token)
- **Roles:** ADMIN, VENDOR, CUSTOMER
- **Validation:** class-validator DTOs
- **Error Handling:** Use NestJS built-in exceptions (NotFoundException, ForbiddenException, BadRequestException)
- **Database transactions:** Use Prisma `$transaction` for multi-step operations

### Frontend (React / Admin)
- **Routing:** React Router v6 (nested routes with Layout)
- **State:** React Context for auth
- **HTTP:** axios via API client module (`src/api/client.ts`)
- **Styling:** CSS with CSS variables (tokens in `src/styles/tokens.css`)
- **UI Components:** Custom components in `src/components/ui/`
- **Notifications:** react-toastify

### Frontend (Next.js / Storefront)
- **Router:** App Router (Next.js 14+)
- **MCP:** Check `storefront/node_modules/next/dist/docs/01-app/02-guides/mcp.md` before using MCP features
- Read `storefront/AGENTS.md` for Next.js conventions

## Code Style

### Backend
- Use TypeScript strict typing
- DTOs in `dto/` subfolder per module
- Service methods should be async
- Use `PrismaService` for all DB operations
- Authorization checks in service layer using userId + userRole
- Use `Pagination` pattern: `{ data, total, page, limit, totalPages }`

### Frontend
- TypeScript strict mode
- Use functional components with hooks
- API calls via `src/api/` modules
- Handle loading/error states in pages
- Use existing UI components from `src/components/ui/`

## File Structure

```
backend/src/
  modules/
    <module>/
      <module>.controller.ts
      <module>.service.ts
      <module>.module.ts
      dto/
        create-<module>.dto.ts
        update-<module>.dto.ts
        query-<module>.dto.ts
  database/
    prisma.service.ts
    prisma.module.ts

admin/src/
  api/
    client.ts        (axios instance)
    auth.ts
  components/
    ui/               (Button, Input, Card, Badge, DataTable)
    layout/           (Header, Sidebar, AdminLayout, PageHeader)
    auth/             (AuthGuard)
  contexts/
    AuthContext.tsx
  pages/
    DashboardPage.tsx
    ProductsPage.tsx
    ...

storefront/          (Next.js App Router)
```

## Common Tasks
- **Add new backend module:** Create controller, service, module, DTOs following existing pattern
- **Add new admin page:** Add route in `App.tsx`, create component in `pages/`
- **Add new API endpoint:** Add route in controller, method in service
- **Database changes:** Modify Prisma schema then run `npx prisma migrate dev`

## Guards
- `AuthGuard` (frontend): Protects routes, redirects to /login if not authenticated
- `JwtAuthGuard` (backend): Validates JWT token
- `RolesGuard` (backend): Checks user role permissions
