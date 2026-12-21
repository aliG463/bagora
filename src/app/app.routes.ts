import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Bagora — Des sacs faits pour vous suivre',
    loadComponent: () => import('./pages/home/home').then((module) => module.Home)
  },
  {
    path: 'boutique',
    title: 'La boutique — Bagora',
    loadComponent: () => import('./pages/shop/shop').then((module) => module.Shop)
  },
  {
    path: 'about',
    title: 'About — Bagora',
    loadComponent: () => import('./pages/about/about').then((module) => module.About)
  },
  {
    path: 'produit/:id',
    title: 'Détail du produit — Bagora',
    loadComponent: () =>
      import('./pages/product-details/product-details').then((module) => module.ProductDetails)
  },
  {
    path: 'panier',
    title: 'Votre panier — Bagora',
    loadComponent: () => import('./pages/cart/cart').then((module) => module.Cart)
  },
  { path: '**', redirectTo: '' }
];
