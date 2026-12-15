import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRODUCTS } from './core/data/products';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'produit/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PRODUCTS.map((product) => ({ id: product.id }))
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
