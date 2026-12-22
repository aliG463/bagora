import { ProductCategory } from '../models/product.model';
import { PRODUCTS } from './products';

describe('Products', () => {
  it('has more than one product in every category', () => {
    const categories: ProductCategory[] = ['Sacs à main', 'Sacs à dos', 'Voyage', 'Accessoires'];

    for (const category of categories) {
      expect(PRODUCTS.filter((product) => product.category === category).length).toBeGreaterThan(1);
    }
  });
});
