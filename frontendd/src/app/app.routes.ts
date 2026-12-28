import { Routes } from '@angular/router';
import { PosComponent } from './features/pos/pos.component';
import { ProductPage } from './features/products/pages/product.page/product.page';
import { CategoryPage } from './features/categories/pages/category.page/category.page';
import { DashboardPage } from './features/dashboard/pages/dashboard-page/dashboard-page';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { LoginPage } from './features/auth/login-page/login-page';
import { authGuardGuard } from './features/auth/guards/auth-guard-guard';

export const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    canActivateChild: [authGuardGuard],
    children: [
      { path: '', redirectTo: 'pos', pathMatch: 'full' },
      { path: 'dashboard/pos', component: PosComponent },
      { path: 'dashboard/products', component: ProductPage },
      { path: 'dashboard/categories', component: CategoryPage },
      { path: 'dashboard/category', redirectTo: 'categories', pathMatch: 'full' },
      { path: 'dashboard/catgories', redirectTo: 'categories', pathMatch: 'full' },
      {
        path: 'dashboard',
        component: DashboardPage,
      },
      { path: '**', redirectTo: 'pos' },
    ],
  },
  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        component: LoginPage,
      },
    ],
  },
];
