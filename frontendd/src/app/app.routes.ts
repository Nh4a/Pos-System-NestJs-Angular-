import { Routes } from '@angular/router';
import { PosComponent } from './features/pos/pos.component';
import { ProductPage } from './features/products/pages/product.page/product.page';
import { CategoryPage } from './features/categories/pages/category.page/category.page';
import { DashboardPage } from './features/dashboard/pages/dashboard-page/dashboard-page';

export const routes: Routes = [
  { path: '', redirectTo: 'pos', pathMatch: 'full' },
  { path: 'pos', component: PosComponent },
  { path: 'products', component: ProductPage },
  { path: 'categories', component: CategoryPage },
  { path: 'category', redirectTo: 'categories', pathMatch: 'full' },
  { path: 'catgories', redirectTo: 'categories', pathMatch: 'full' },
  {
    path: 'dashboard', component: DashboardPage
  },
  { path: '**', redirectTo: 'pos' },
];
