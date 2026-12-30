# SupaPOS — Full-Stack Point of Sale (POS) System

A full-stack Point of Sale (POS) and retail management web application built with **NestJS 12**, **TypeORM**, **PostgreSQL**, and **Angular 21** (standalone components + Signals + Tailwind CSS v4).

---

## Key Features

- **POS Sales Terminal (`/dashboard/pos`)**: Fast product search, category & stock-level filtering, sorting, cart management with live stock validation, checkout modal supporting **Cash**, **ABA**, and **KHQR** payment methods, automatic change calculation, and printable receipt preview.
- **Analytics Dashboard (`/dashboard`)**: Period-based (`today`, `week`, `month`, `year`, `custom`) revenue summary, Average Order Value (AOV), Chart.js revenue timeline, payment method breakdown, and top-selling products leaderboard.
- **Product & Inventory Management (`/dashboard/products`)**: Full CRUD catalog with category assignment, stock tracking, Cloudinary image uploads, and transactional stock deduction with pessimistic locking during checkout.
- **Category Management (`/dashboard/categories`)**: Full CRUD for product categories with Cloudinary image uploads and linked product counts.
- **Cookie-Based JWT Authentication (`/login`)**: Global NestJS `AccessTokenGuard` reading an `httpOnly` `pos-token` cookie, bcrypt password hashing, and Angular route guards + HTTP interceptor with automatic `401` redirection.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | NestJS 12 (`@nestjs/core`, `@nestjs/jwt`, `@nestjs/config`, `@nestjs/swagger`), TypeScript 6, Express 5 |
| **Database & ORM** | PostgreSQL (`pg`), TypeORM 1.1 with explicit migrations (`synchronize: false`) |
| **Media Storage** | Cloudinary v2 + Multer (`memoryStorage`, max 5 MB) |
| **Frontend** | Angular 21 (Standalone Components, Signals, Reactive/Template Forms), Tailwind CSS v4, Chart.js 4, Luxon 3 |
| **Testing & Linting** | Vitest 4 (unit & e2e), Supertest, Oxlint, Prettier |
| **Package Managers** | `pnpm` (backend), `npm` (frontend) |

---

## System Architecture

```mermaid
flowchart LR
    subgraph Client ["Frontend (Angular 21 — :4200)"]
        UI[Dashboard / POS / Products / Categories / Login]
        Guard[authGuardGuard]
        Interceptor[authInterceptorInterceptor<br/>withCredentials: true]
        UI --> Guard
        UI --> Interceptor
    end

    subgraph Server ["Backend (NestJS 12 — :3000)"]
        AuthGuard[Global AccessTokenGuard<br/>Cookie: pos-token]
        Controllers[Auth / Dashboard / Orders /<br/>Products / Categories / Users]
        Services[Domain Services &<br/>Transactional Order Engine]
        Upload[ImageUploadeService]
        AuthGuard --> Controllers --> Services
        Services --> Upload
    end

    subgraph External ["Infrastructure"]
        PG[(PostgreSQL)]
        CLD[(Cloudinary)]
    end

    Interceptor -->|HTTP + httpOnly Cookie| AuthGuard
    Services -->|TypeORM| PG
    Upload -->|Upload Stream / Destroy| CLD
```

---

## Project Structure

```text
POS-system/
├── backend/                        # NestJS 12 REST API
│   ├── src/
│   │   ├── auth/                   # Sign-in, JWT config, bcrypt hashing, global AccessTokenGuard
│   │   ├── categories/             # Category entity, controller, service, DTOs
│   │   ├── common/                 # Multer upload config & date/time constants
│   │   ├── config/                 # Database & Cloudinary config namespaces
│   │   ├── dashboard/              # Analytics endpoints & date-range helpers
│   │   ├── database/               # TypeORM CLI data-source configuration
│   │   ├── image-uploads/          # Cloudinary upload & deletion service
│   │   ├── migrations/             # TypeORM PostgreSQL schema migrations
│   │   ├── orders/                 # Order entity, transactional checkout, stats providers
│   │   ├── orders-item/            # OrderItem entity & line-item creation service
│   │   ├── product/                # Product entity, CRUD, stock locking, top-sales queries
│   │   ├── users/                  # User entity & management endpoints
│   │   ├── app.module.ts           # Root NestJS module
│   │   └── main.ts                 # Bootstrap, ValidationPipe, cookie-parser, CORS
│   ├── test/                       # E2E tests
│   ├── migration-docs.txt          # TypeORM migration CLI reference
│   └── package.json
├── frontendd/                      # Angular 21 SPA
│   ├── src/app/
│   │   ├── features/
│   │   │   ├── auth/               # Login page, AuthService, authGuardGuard, authInterceptor
│   │   │   ├── categories/         # Category page, modal form, CategoryService
│   │   │   ├── dashboard/          # Dashboard page, KPI cards, Chart.js revenue chart, top items
│   │   │   ├── pos/                # POS terminal, cart, checkout modal, receipt modal, PosService, Order service
│   │   │   └── products/           # Product page, product form, loading indicator, ProductService
│   │   ├── layouts/                # DashboardLayout (shell + live clock) & AuthLayout
│   │   ├── models/                 # Shared TypeScript interfaces
│   │   ├── pipes/                  # Custom date-format pipe
│   │   ├── shared/validators/      # Custom form validators (e.g., noSpace)
│   │   ├── app.config.ts           # Router & HttpClient interceptor providers
│   │   └── app.routes.ts           # Application route tree
│   └── package.json
├── DASHBOARD_ANALYSIS.md           # Dashboard architecture & design specification
└── README.md                       # Project documentation
```

---

## Database Schema

The backend connects to PostgreSQL via TypeORM (`autoLoadEntities: true`, `synchronize: false`).

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : "has many (SET NULL on delete)"
    ORDERS ||--|{ ORDER_ITEMS : "contains (CASCADE on delete)"
    PRODUCTS ||--o{ ORDER_ITEMS : "referenced by (SET NULL on delete)"

    USERS {
        int id PK
        varchar userName
        varchar gmail UK
        varchar password
        varchar profileImageUrl
        varchar role
        timestamp createdDate
        timestamp updatedDate
        timestamp deletedDate
    }

    CATEGORIES {
        int id PK
        varchar categoryName
        varchar imageUrl
        varchar imagePublicId
        timestamp createdAt
        timestamp updatedAt
        timestamp removedAt
    }

    PRODUCTS {
        int id PK
        varchar productName
        decimal unitPrice
        int stockQty
        varchar imageUrl
        varchar imagePublicId
        text description
        int categoryId FK
    }

    ORDERS {
        uuid orderId PK
        varchar receiptNumber UK
        int itemCount
        decimal total
        enum paymentMethod "cash | aba | khqr"
        timestamptz createdAt
    }

    ORDER_ITEMS {
        uuid orderItemId PK
        uuid orderId FK
        int productId FK
        varchar productName
        decimal price
        int quantity
        decimal subtotal
    }
```

---

## Authentication & Security Flow

1. **Global Protection**: `AccessTokenGuard` is registered globally via `APP_GUARD` in `AuthModule`. Every API route requires authentication unless decorated with `@IsPublic` (currently `POST /api/auth/sign-in`).
2. **Sign-In**: `POST /api/auth/sign-in` validates credentials against bcrypt-hashed passwords in `users`, signs a JWT, and sets an `httpOnly` cookie named `pos-token` (`sameSite: 'lax'`, `path: '/'`).
3. **Frontend Session Check**:
   - `authInterceptorInterceptor` attaches `withCredentials: true` to every outgoing HTTP request and redirects to `/login` on `401` responses.
   - `authGuardGuard` protects all `DashboardLayout` child routes. If the user is not yet loaded in memory, it calls `GET /api/auth/me` to restore the session from the cookie or redirects to `/login`.

---

## Backend API Reference

Base URL: `http://localhost:3000`  
All routes except `POST /api/auth/sign-in` require a valid `pos-token` cookie.

### Auth (`/api/auth`)
| Method | Endpoint | Public | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/sign-in` | Yes | Authenticate with `{ gmail, password }`; sets `pos-token` cookie and returns user profile |
| `GET` | `/api/auth/me` | No | Returns the currently authenticated user profile |

### Products (`/api/product`)
| Method | Endpoint | Content-Type | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/product` | JSON | List all products |
| `POST` | `/api/product` | `multipart/form-data` | Create a product (optional `file` image uploaded to Cloudinary) |
| `PUT` | `/api/product/:id` | `multipart/form-data` | Update a product and optionally replace its image |
| `DELETE` | `/api/product/:id` | JSON | Delete a product by ID |

### Categories (`/api/category`)
| Method | Endpoint | Content-Type | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/category` | JSON | List all categories |
| `GET` | `/api/category/:id` | JSON | Get a single category by ID |
| `POST` | `/api/category` | `multipart/form-data` | Create a category (optional `file` image) |
| `PATCH` | `/api/category/:id` | `multipart/form-data` | Partially update a category (optional `file` image) |
| `DELETE` | `/api/category/:id` | JSON | Delete a category by ID |

### Orders (`/api/order`)
| Method | Endpoint | Body | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/order` | `{ paymentMethod: 'cash' \| 'aba' \| 'khqr', products: [{ productId, quantity }] }` | Runs inside a PostgreSQL transaction: locks products, validates & deducts stock, generates a unique `receiptNumber`, saves `Order` and `OrderItem` records |

### Dashboard Analytics (`/api/dashboard`)
All dashboard endpoints accept query parameters:
- `period`: `'today' | 'week' | 'month' | 'year' | 'custom'` (default: `'today'`)
- `startDate` / `endDate`: ISO date strings (used when `period=custom`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/dashboard/order-summary` | Revenue and order count summary for current vs. previous period |
| `GET` | `/api/dashboard/revenue-chart` | Grouped revenue series for Chart.js visualization |
| `GET` | `/api/dashboard/order-payment-method-total` | Total sales volume grouped by payment method (`cash`, `aba`, `khqr`) |
| `GET` | `/api/dashboard/top-sale-products` | Top-selling products ranked by sales for the period |

### Users (`/api/users`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/users` | List all users |
| `POST` | `/api/users` | Create a new user (password hashed with bcrypt) |

> **Image Uploads**: Multer accepts `image/png`, `image/jpg`, `image/webp`, and `image/svg+xml` up to **5 MB** per file (`field name: file`).

---

## Frontend Routes

| Route | Component | Layout | Guard |
| :--- | :--- | :--- | :--- |
| `/login` | `LoginPage` | `AuthLayout` | Public |
| `/dashboard` | `DashboardPage` | `DashboardLayout` | `authGuardGuard` |
| `/dashboard/pos` | `PosComponent` | `DashboardLayout` | `authGuardGuard` |
| `/dashboard/products` | `ProductPage` | `DashboardLayout` | `authGuardGuard` |
| `/dashboard/categories` | `CategoryPage` | `DashboardLayout` | `authGuardGuard` |

---

## Getting Started

### Prerequisites
- **Node.js** (v20+ recommended)
- **pnpm** (for `backend`) and **npm** (for `frontendd`)
- **PostgreSQL** database instance
- **Cloudinary** account (for product & category image uploads)

### 1. Configure Backend Environment

Create `backend/.env` with the following variables:

```env
PORT=3000

# PostgreSQL
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER_NAME=postgres
DATABASE_PASSWORD=your_password
DATABASE_NAME=pos_db

# JWT
JWT_SECRET=your_jwt_secret
JWT_TTL=3600000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 2. Install & Run Backend

```bash
cd backend
pnpm install

# Run database migrations
npx typeorm-ts-node-esm migration:run -d src/database/data-source.ts

# Start development server (http://localhost:3000)
pnpm run start:dev
```

### 3. Install & Run Frontend

```bash
cd frontendd
npm install

# Start Angular dev server (http://localhost:4200)
npm start
```

Open `http://localhost:4200` in your browser. CORS on the backend is configured to allow `http://localhost:4200` with credentials enabled.

---

## Scripts & Testing

### Backend (`backend/`)
- `pnpm run start:dev` — Start NestJS in watch mode
- `pnpm run build` — Compile production build to `dist/`
- `pnpm run start:prod` — Run compiled server (`node dist/main`)
- `pnpm run lint` — Lint with Oxlint
- `pnpm run format` — Format with Prettier
- `pnpm run test` — Run Vitest unit tests
- `pnpm run test:e2e` — Run Vitest E2E tests

### Frontend (`frontendd/`)
- `npm start` — Start Angular dev server (`ng serve`)
- `npm run build` — Build production bundle
- `npm test` — Run Vitest unit tests (`ng test`)

---

## Developer Notes

- **Frontend Directory Name**: The Angular workspace directory is named `frontendd/`.
- **Migrations Path on Case-Sensitive OS**: `backend/src/database/data-source.ts` currently references `src/Migrations/*.ts` while the directory is `src/migrations/`. On Linux/macOS (case-sensitive filesystems), update the glob to `src/migrations/*.ts` before running TypeORM CLI migrations.
- **Cookie Security in Production**: `AuthController.signIn` sets `secure: false` on the `pos-token` cookie for local HTTP development; enable `secure: true` behind HTTPS in production.
- **Additional Documentation**: See [`DASHBOARD_ANALYSIS.md`](./DASHBOARD_ANALYSIS.md) for the original SupaPOS dashboard architectural blueprint and design system notes.
