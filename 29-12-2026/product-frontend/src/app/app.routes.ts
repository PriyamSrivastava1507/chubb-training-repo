
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./product/product').then(m => m.Product)
  },

  {
    path: 'products/add',
    loadComponent: () =>
      import('./add-product/add-product').then(m => m.AddProduct)
  },

  {
    path: 'products/edit/:id',
    loadComponent: () =>
      import('./add-product/add-product').then(m => m.AddProduct)
  },

  {
    path: 'products/:id',
    loadComponent: () =>
      import('./product-details/product-details').then(m => m.ProductDetails)
  },

  {
    path: '**',
    redirectTo: 'products'
  }

];
