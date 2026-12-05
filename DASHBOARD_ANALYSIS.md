# SupaPOS - Dashboard Page Architectural Analysis & API Retrieval Guide

> **Project:** NestJS (Backend) + Angular 19+ Standalone (Frontend) Point of Sale System  
> **Author / Generated:** Antigravity AI  
> **Status:** Architecture Blueprint & Implementation Specification  

---

## 1. Executive Summary & Purpose

### 1.1 Why a Dashboard Page?
In modern retail and F&B Point of Sale (POS) environments, cashiers and store managers operate in fast-paced scenarios. While the **Sales Terminal (`/pos`)** is optimized for high-speed item ringing and receipt printing, and the **Catalog (`/products`, `/categories`)** is optimized for stock maintenance, the business lacks a **central operational command center**.

The **Dashboard Page (`/dashboard`)** provides store managers with instant visibility into:
1. **Financial Velocity:** How much revenue was generated today vs yesterday, average ticket size, and profit trends.
2. **Operational Health:** Real-time inventory risk (low stock / out-of-stock items) before the register runs out of stock during peak hours.
3. **Transaction Velocity & Channel Mix:** Which payment gateways customers are using (Cash vs ABA vs KHQR) to reconcile cash registers at end-of-shift.
4. **Product Insights:** What menu items are driving sales and which categories need promotion or replenishment.

---

## 2. Existing System Audit

### 2.1 Backend Architecture (NestJS + TypeORM + PostgreSQL)
| Module | Existing Endpoints | Entities & Schemas | Dashboard Readiness |
| :--- | :--- | :--- | :--- |
| **Products** (`/api/product`) | `GET /api/product`<br>`POST /api/product`<br>`PUT /api/product/:id`<br>`DELETE /api/product/:id` | `Product`: `id`, `productName`, `unitPrice`, `stockQty`, `imageUrl`, `imagePublicId`, `description`, `category` (ManyToOne) | **100% Ready:** Can instantly calculate total products, low-stock alerts, out-of-stock items, and total catalog asset valuation. |
| **Categories** (`/api/category`) | `GET /api/category`<br>`POST /api/category`<br>`PATCH /api/category/:id`<br>`DELETE /api/category/:id` | `Category`: `id`, `categoryName`, `imageUrl`, `imagePublicId`, `createdAt`, `updatedAt`, `removedAt`, `product` (OneToMany) | **100% Ready:** Department count, cloud asset sync status, active vs archived categories. |
| **Orders** (`/api/order`) | `POST /api/order` | `Order`: `orderId` (UUID), `receiptNumber`, `itemCount`, `total`, `paymentMethod` (Enum: `cash`, `aba`, `khqr`), `createdAt`<br>`OrderItem`: `productName`, `price`, `quantity`, `subtotal` | **Requires `GET` Endpoint:** Currently has `createOrder` with stock deduction transaction and `findOrderById`. Adding `GET /api/order` or summary queries unlocks live backend-aggregated metrics. |
| **Users** (`/api/users`) | `GET /api/users`<br>`POST /api/users` | `User`: user profiles, roles | **Ready:** Active cashier and manager metrics. |

### 2.2 Frontend Architecture (Angular 19 Standalone + Signals + Tailwind)
- **App Shell (`app.html`, `app.ts`):** Top navigation bar with live clock, James Davidson manager profile, dark forest green theme (`#002B24`), responsive left sidebar.
- **POS Service (`pos.service.ts`):** Central reactive state with Signals. Already records full order transactions (`POSOrder`) into `orderHistory()` and persists them to `localStorage` key `'quickpos_order_history_v1'`.
- **Product Service (`product.service.ts`):** Reactive `products()` signal connected to `/api/product` with automatic offline demo fallback.
- **Category Service (`category.service.ts`):** Reactive `categories()` signal connected to `/api/category`.

---

## 3. Recommended Dashboard Features & Layout

```
+---------------------------------------------------------------------------------------------------+
| Top Bar: Welcome Back, James Davidson! • Realtime Sync • Today: Wed, Nov 24, 2026                 |
+---------------------------------------------------------------------------------------------------+
| Filter Capsule: [ Today | Yesterday | Last 7 Days | This Month ]    [ + Open Register ] [ Quick Sale ] |
+---------------------------------------------------------------------------------------------------+
| KPI BENTO MOSAIC (4 CARDS)                                                                        |
|  [ $ Total Revenue ]       [ Total Orders ]       [ Avg Order Value ]      [ Low Stock Alert ]    |
|    $3,482.50 (+14.2%)        148 orders (+8%)       $23.53 per order         4 items need restock |
+---------------------------------------------------------------------------------------------------+
| SALES VELOCITY & TIMELINE CHARTS                                                                  |
|  [ Hourly Sales Curve / Revenue Bar Chart ]        [ Payment Channels Donut Breakdown ]           |
|    - 08:00 to 22:00 peak hours                       - Cash: 45%                                  |
|    - Revenue bars with tooltip values                - ABA: 35%                                   |
|                                                      - KHQR: 20%                                  |
+---------------------------------------------------------------------------------------------------+
| OPERATIONAL MATRIX                                                                                |
|  [ Top Selling Menu Items (Ranked) ]               [ Recent Sales Transactions Feed ]             |
|    1. Classic Cheeseburger - 48 sold ($431.52)       #ORDER-9812 • Jane Doe • $28.50 • Cash       |
|    2. Artisanal Hot Latte  - 34 sold ($153.00)       #ORDER-9811 • Walk-in  • $14.20 • KHQR       |
|    3. Belgian Waffle Set   - 22 sold ($176.00)       #ORDER-9810 • Mike B.  • $42.00 • ABA        |
+---------------------------------------------------------------------------------------------------+
| QUICK ACTION LAUNCHPAD                                                                            |
|  [ New Sale Terminal ]  [ Manage Products ]  [ Category Setup ]  [ Export Daily Shift CSV Report ] |
+---------------------------------------------------------------------------------------------------+
```

### 3.1 Feature Specifications

#### 1. KPI Executive Summary Mosaic (4-Up Bento Grid)
- **Today's Gross Revenue:** Cumulative sum of completed orders within selected timeframe. Includes percentage delta compared to previous day/period.
- **Completed Sales Volume:** Count of successful checkout receipts.
- **Average Order Value (AOV):** `Total Revenue / Total Orders`. Key metric for upsells and ticket optimization.
- **Inventory Risk Indicator:** Real-time count of products where `stockQty <= 5` or `stockQty == 0`. Direct button to restock.

#### 2. Hourly Sales Velocity Chart
- Interactive visual chart (using HTML5 Canvas or SVG lightweight curve) showing sales distribution throughout business hours (e.g. 09:00 - 22:00).
- Highlights lunch rush (11:30 - 13:30) and dinner rush (18:00 - 20:30).

#### 3. Payment Method Distribution
- Visual breakdown of transactions by method: **Cash**, **ABA Mobile**, and **KHQR / UPI**.
- Critical for register cash drawer reconciliation at the end of each cashier shift.

#### 4. Top Selling Products Leaderboard
- Top 5-8 menu items ranked by unit sales and generated revenue.
- Displays thumbnail, product name, units sold, total revenue, and remaining stock warning if low.

#### 5. Recent Transactions Feed
- Real-time tabular list of the latest 5-10 orders.
- Columns: Receipt Number, Customer Name, Timestamp, Items count, Payment Badge, Amount, and 1-click **Receipt Reprint** action.

#### 6. Low Stock Urgent Restock Watchlist
- Table or pill list showing items whose `stockQty <= 5` with direct shortcut to the product edit modal.

---

## 4. How to Retrieve Data from the API

There are two parallel approaches to retrieve dashboard data:
- **Approach A (Immediate / Frontend-Aggregated):** Uses existing backend endpoints + POS local state without changing backend code.
- **Approach B (Backend-Aggregated / Enterprise API):** Adds specialized analytics endpoints in NestJS for multi-device sync and high performance.

---

### 4.1 Approach A: Immediate Frontend Aggregation (Zero Backend Changes)

The frontend already has access to:
1. Catalog data via `ProductService.products()` (`GET /api/product`).
2. Category data via `CategoryService.categories()` (`GET /api/category`).
3. Sales and completed orders via `PosService.orderHistory()` (persisted in `localStorage`).

#### Frontend Aggregation Flow:
```typescript
// src/app/features/dashboard/services/dashboard.service.ts
import { Injectable, computed, inject, signal } from '@angular/core';
import { ProductService } from '../../products/service/product.service';
import { PosService } from '../../pos/services/pos.service';
import { CategoryService } from '../../categories/services/category.service';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private productService = inject(ProductService);
  private posService = inject(PosService);
  private categoryService = inject(CategoryService);

  // Specific calendar day selection: 'YYYY-MM-DD' (defaults to today)
  public selectedDate = signal<string>(new Date().toISOString().split('T')[0]);

  // Mode: 'single_day' | 'week' | 'month'
  public filterMode = signal<'single_day' | 'week' | 'month'>('single_day');

  // Day navigation helpers
  public setSpecificDate(dateStr: string) {
    this.selectedDate.set(dateStr);
    this.filterMode.set('single_day');
  }

  public stepDay(offsetDays: number) {
    const current = new Date(this.selectedDate());
    current.setDate(current.getDate() + offsetDays);
    this.selectedDate.set(current.toISOString().split('T')[0]);
  }

  // 1. Filter orders specifically by the selected calendar day
  public filteredOrders = computed(() => {
    const orders = this.posService.orderHistory();
    const mode = this.filterMode();
    const targetDate = this.selectedDate();

    return orders.filter((order) => {
      const orderDateStr = new Date(order.createdAt).toISOString().split('T')[0];
      if (mode === 'single_day') {
        return orderDateStr === targetDate;
      }
      if (mode === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return new Date(order.createdAt) >= weekAgo;
      }
      if (mode === 'month') {
        const target = new Date(targetDate);
        const orderDate = new Date(order.createdAt);
        return (
          orderDate.getMonth() === target.getMonth() &&
          orderDate.getFullYear() === target.getFullYear()
        );
      }
      return true;
    });
  });

  // 2. Financial KPIs
  public totalRevenue = computed(() =>
    this.filteredOrders().reduce((sum, o) => sum + (o.total || 0), 0)
  );

  public totalOrdersCount = computed(() => this.filteredOrders().length);

  public averageOrderValue = computed(() => {
    const count = this.totalOrdersCount();
    return count > 0 ? this.totalRevenue() / count : 0;
  });

  // 3. Inventory Alerts (from live Product API)
  public lowStockProducts = computed(() =>
    this.productService.products().filter((p) => p.stockQty > 0 && p.stockQty <= 5)
  );

  public outOfStockProducts = computed(() =>
    this.productService.products().filter((p) => p.stockQty <= 0)
  );

  // 4. Payment Method Breakdown
  public paymentBreakdown = computed(() => {
    const orders = this.filteredOrders();
    const counts = { cash: 0, aba: 0, khqr: 0 };
    const amounts = { cash: 0, aba: 0, khqr: 0 };

    orders.forEach((o) => {
      const method = (o.paymentMethod || 'cash').toLowerCase();
      if (method in counts) {
        counts[method as keyof typeof counts]++;
        amounts[method as keyof typeof amounts] += o.total;
      }
    });

    const total = this.totalRevenue() || 1;
    return {
      cash: { count: counts.cash, amount: amounts.cash, percentage: (amounts.cash / total) * 100 },
      aba: { count: counts.aba, amount: amounts.aba, percentage: (amounts.aba / total) * 100 },
      khqr: { count: counts.khqr, amount: amounts.khqr, percentage: (amounts.khqr / total) * 100 },
    };
  });

  // 5. Top Velocity Items
  public topSellingProducts = computed(() => {
    const itemMap = new Map<string, { name: string; quantity: number; revenue: number }>();

    this.filteredOrders().forEach((order) => {
      order.items.forEach((item) => {
        const current = itemMap.get(item.product.productName) || {
          name: item.product.productName,
          quantity: 0,
          revenue: 0,
        };
        current.quantity += item.quantity;
        current.revenue += item.subtotal;
        itemMap.set(item.product.productName, current);
      });
    });

    return Array.from(itemMap.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  });
}
```

---

### 4.2 Approach B: Backend NestJS Analytics Endpoints (Recommended Upgrade)

To ensure sales data syncs across multiple cashier registers, tablets, and manager devices, add the following endpoints to `backend/src/orders/order.controller.ts`:

#### 1. `GET /api/order` (Get all orders with pagination & date range)
```typescript
// backend/src/orders/order.controller.ts
@Get()
public async getOrders(
  @Query('startDate') startDate?: string,
  @Query('endDate') endDate?: string,
  @Query('limit') limit = 50,
) {
  return this.orderService.findAllOrders(startDate, endDate, limit);
}
```

#### 2. `GET /api/order/dashboard/stats` (Server-Side Aggregations)
Returns pre-calculated metrics in a single network round-trip:
```json
{
  "summary": {
    "todayRevenue": 3482.50,
    "revenueChangePercent": 14.2,
    "todayOrders": 148,
    "ordersChangePercent": 8.0,
    "averageOrderValue": 23.53,
    "lowStockAlertsCount": 4
  },
  "paymentMethods": [
    { "method": "cash", "amount": 1567.12, "count": 68, "percent": 45.0 },
    { "method": "aba", "amount": 1218.88, "count": 52, "percent": 35.0 },
    { "method": "khqr", "amount": 696.50, "count": 28, "percent": 20.0 }
  ],
  "hourlySales": [
    { "hour": "09:00", "revenue": 142.00, "orders": 8 },
    { "hour": "10:00", "revenue": 210.50, "orders": 12 },
    { "hour": "12:00", "revenue": 680.00, "orders": 34 },
    { "hour": "18:00", "revenue": 820.00, "orders": 41 }
  ],
  "topProducts": [
    { "id": 1, "productName": "Classic Cheeseburger", "soldQty": 48, "revenue": 431.52 },
    { "id": 2, "productName": "Artisanal Cappuccino", "soldQty": 34, "revenue": 153.00 },
    { "id": 4, "productName": "Belgian Waffle Combo", "soldQty": 22, "revenue": 176.00 }
  ]
}
```

#### TypeORM SQL Query Implementation:
```typescript
// backend/src/orders/providers/order.service.ts
public async getDashboardStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Revenue & Order Count Today
  const todaySummary = await this.orderRepo
    .createQueryBuilder('order')
    .select('SUM(order.total)', 'revenue')
    .addSelect('COUNT(order.orderId)', 'count')
    .addSelect('AVG(order.total)', 'aov')
    .where('order.createdAt >= :today', { today })
    .getRawOne();

  // Payment Breakdown
  const payments = await this.orderRepo
    .createQueryBuilder('order')
    .select('order.paymentMethod', 'method')
    .addSelect('COUNT(order.orderId)', 'count')
    .addSelect('SUM(order.total)', 'amount')
    .where('order.createdAt >= :today', { today })
    .groupBy('order.paymentMethod')
    .getRawMany();

  return {
    todaySummary,
    payments,
  };
}
```

---

## 5. UI Architecture & Design Alignment (SupaPOS Theme)

To maintain 100% design consistency with the SupaPOS design language:

### Color Palette
- **Canvas Base:** `#F4F7F6` (light neutral background)
- **TopBar & Sidebar:** `#002B24` with `#00382E` hover highlights
- **Primary Accent:** `#00B074` (brand green) with `#009e67` hover
- **Mint Highlights:** `#E7F7F0` (badge tags, positive delta indicators)
- **Warning / Alert:** `#FFF1F2` / `#E11D48` (rose red for out of stock)
- **Cards & Containers:** `bg-white rounded-2xl shadow-xs border border-slate-200/80`
- **Typography:** `Plus Jakarta Sans`, 400/600/700/800 weights

### Navigation Wiring
In `frontendd/src/app/app.html` & `app.routes.ts`:
```typescript
// app.routes.ts
export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardPage },
  { path: 'pos', component: PosComponent },
  { path: 'products', component: ProductPage },
  { path: 'categories', component: CategoryPage },
];
```
In `app.html` sidebar menu:
Update the `Dashboard` navigation link to point to `/dashboard` with `routerLink="/dashboard"` and `routerLinkActive="bg-[#00B074] text-white shadow-md shadow-emerald-900/40 font-semibold"`.

---

## 6. Implementation Step-by-Step Roadmap

| Phase | Milestone | Deliverables |
| :---: | :--- | :--- |
| **Phase 1** | **Frontend Service & State Setup** | Create `DashboardService` with signals aggregating `ProductService`, `CategoryService`, and `PosService.orderHistory`. |
| **Phase 2** | **Dashboard View Component** | Build `dashboard.page.ts`, `dashboard.page.html`, and `dashboard.page.css` inside `src/app/features/dashboard/`. |
| **Phase 3** | **Interactive Visual Widgets** | Render the 4-up KPI Bento cards, payment distribution pill bars, top products leaderboard, and live recent orders table. |
| **Phase 4** | **Routing & Shell Linkage** | Connect `/dashboard` in `app.routes.ts`, activate the sidebar "Dashboard" button, and set default redirect to `/dashboard`. |
| **Phase 5 (Optional)** | **NestJS Backend Analytics** | Add `@Get()` and `@Get('dashboard/stats')` in NestJS `OrderController` for server-side persistence. |

---

## 7. Summary & Next Actions

This analysis provides the complete architectural foundation for your SupaPOS Dashboard:
1. **Immediate Execution:** The frontend can be built immediately using the existing product, category, and POS order history data without waiting on backend changes.
2. **Clean Code Structure:** Signals-based reactive programming guarantees instant UI updates whenever a new sale is completed or inventory is updated.
3. **Enterprise Scalable:** Clear roadmap for adding NestJS aggregation queries when ready.
