import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { PRODUCTS } from '../../core/data/products';
import { CartService } from '../../core/services/cart.service';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, NgOptimizedImage, ProductCard, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly cart = inject(CartService);
  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap
  });
  protected readonly quantity = signal(1);
  protected readonly addedMessage = signal('');
  protected readonly product = computed(
    () => PRODUCTS.find((item) => item.id === this.routeParams().get('id')) ?? null
  );
  protected readonly relatedProducts = computed(() =>
    PRODUCTS.filter((item) => item.id !== this.product()?.id).slice(0, 4)
  );

  protected changeQuantity(amount: number): void {
    this.quantity.update((current) => Math.max(1, current + amount));
  }

  protected addToCart(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    this.cart.add(product, this.quantity());
    this.addedMessage.set(`${product.name} ajouté au panier.`);
  }
}
