import { computed, Injectable, signal } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);

  readonly items = this.cartItems.asReadonly();
  readonly itemCount = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0)
  );
  readonly subtotal = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.price * item.quantity, 0)
  );

  add(product: Product, quantity = 1): void {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError('La quantité à ajouter doit être un entier positif.');
    }

    this.cartItems.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);

      return existing
        ? items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...items, { product, quantity }];
    });
  }

  updateQuantity(productId: string, quantity: number): void {
    if (!Number.isInteger(quantity)) {
      throw new RangeError('La quantité doit être un nombre entier.');
    }

    if (quantity < 1) {
      this.remove(productId);
      return;
    }

    this.cartItems.update((items) =>
      items.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  }

  remove(productId: string): void {
    this.cartItems.update((items) => items.filter((item) => item.product.id !== productId));
  }
}
