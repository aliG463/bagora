import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { PRODUCTS } from '../data/products';

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartService);
  });

  it('combines repeated additions and calculates the subtotal', () => {
    const product = PRODUCTS[0];

    cart.add(product);
    cart.add(product, 2);

    expect(cart.itemCount()).toBe(3);
    expect(cart.subtotal()).toBe(product.price * 3);
    expect(cart.items()).toHaveLength(1);
  });

  it('removes an item when its quantity is decreased to zero', () => {
    const product = PRODUCTS[0];

    cart.add(product);
    cart.updateQuantity(product.id, 0);

    expect(cart.items()).toEqual([]);
    expect(cart.itemCount()).toBe(0);
  });

  it('rejects non-positive additions', () => {
    expect(() => cart.add(PRODUCTS[0], 0)).toThrow(RangeError);
  });
});
