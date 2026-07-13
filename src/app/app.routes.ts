import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Public Route
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(c => c.Login)
  },

  // Protected Layout
  {
    path: '',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./shared/layout/layout/layout')
        .then(c => c.Layout),

    children: [

      {
        path: 'dashboard',

        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(c => c.Dashboard)
      },

      {
        path: 'users',

        loadComponent: () =>
          import('./features/users/users')
            .then(c => c.Users)
      },

      {
         path: 'categories',
         loadComponent: () =>
         import('./features/category/pages/category-list/category-list')
            .then(c => c.CategoryList)
      },

      {
        path: 'inventory',

        loadComponent: () =>
          import('./features/inventory/inventory')
            .then(c => c.Inventory)
      },

      {
        path: 'purchase',

        loadComponent: () =>
          import('./features/purchase/purchase')
            .then(c => c.Purchase)
      },

      {
        path: 'sales',

        loadComponent: () =>
          import('./features/sales/sales')
            .then(c => c.Sales)
      },

      {
        path: 'product',

        loadComponent: () =>
          import('./features/product/pages/product-list/product-list')
            .then(c => c.ProductList)
      },

      {
        path: 'finance',

        loadComponent: () =>
          import('./features/finance/finance')
            .then(c => c.Finance)
      },

      {
        path: 'reports',

        loadComponent: () =>
          import('./features/reports/reports')
            .then(c => c.Reports)
      },

      {
        path: 'settings',

        loadComponent: () =>
          import('./features/settings/settings')
            .then(c => c.Settings)
      }

    ]

  },

  {
    path: '**',
    redirectTo: 'login'
  }

];