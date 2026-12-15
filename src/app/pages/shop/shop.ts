import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductCategory } from '../../core/models/product.model';
import { PRODUCTS } from '../../core/data/products';
import { ProductCard } from '../../shared/product-card/product-card';

type SortOption = 'recommended' | 'price-asc' | 'price-desc';

@Component({
  selector: 'app-shop',
  imports: [ProductCard],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Shop {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap
  });
  protected readonly products = PRODUCTS;
  protected readonly categories: (ProductCategory | 'Tous')[] = [
    'Tous',
    'Sacs à main',
    'Sacs à dos',
    'Voyage',
    'Accessoires'
  ];
  protected readonly searchTerm = signal('');
  protected readonly sortOption = signal<SortOption>('recommended');
  protected readonly selectedCategory = computed(() => {
    const category = this.queryParams().get('categorie');
    return this.categories.find((item) => item === category) ?? 'Tous';
  });
  protected readonly visibleProducts = computed(() => {
    const search = this.searchTerm().trim().toLocaleLowerCase('fr');
    const filtered = this.products.filter((product) => {
      const matchesCategory =
        this.selectedCategory() === 'Tous' || product.category === this.selectedCategory();
      const matchesSearch =
        search.length === 0 ||
        `${product.name} ${product.category} ${product.color}`.toLocaleLowerCase('fr').includes(search);

      return matchesCategory && matchesSearch;
    });

    switch (this.sortOption()) {
      case 'price-asc':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...filtered].sort((a, b) => b.price - a.price);
      default:
        return filtered;
    }
  });

  protected setSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected setSort(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'recommended' || value === 'price-asc' || value === 'price-desc') {
      this.sortOption.set(value);
    }
  }

  protected selectCategory(category: ProductCategory | 'Tous'): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { categorie: category === 'Tous' ? null : category },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }
}
