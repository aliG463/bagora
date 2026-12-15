import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, NgOptimizedImage, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Cart {
  private readonly cart = inject(CartService);
  protected readonly items = this.cart.items;
  protected readonly subtotal = this.cart.subtotal;
  protected readonly shipping = computed(() =>
    this.subtotal() === 0 || this.subtotal() >= 80 ? 0 : 5
  );
  protected readonly total = computed(() => this.subtotal() + this.shipping());
  protected readonly amountToFreeShipping = computed(() => Math.max(0, 80 - this.subtotal()));
  protected readonly checkoutMessage = signal('');

  protected updateQuantity(productId: string, quantity: number): void {
    this.cart.updateQuantity(productId, quantity);
  }

  protected removeItem(productId: string): void {
    this.cart.remove(productId);
  }

  protected showCheckoutNotice(): void {
    this.checkoutMessage.set('Le paiement en ligne sera bientôt disponible.');
  }
}
