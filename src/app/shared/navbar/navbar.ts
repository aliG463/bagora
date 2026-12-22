import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductCategory } from '../../core/models/product.model';

@Component({
  selector: 'app-navbar',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Navbar {
  protected readonly cartCount = inject(CartService).itemCount;
  protected readonly menuOpen = signal(false);
  protected readonly categoryMenuOpen = signal(false);
  protected readonly categories: {
    name: ProductCategory;
    image: string;
    imageAlt: string;
  }[] = [
    {
      name: 'Sacs à main',
      image:
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&h=800&q=85',
      imageAlt: 'Sac à main élégant en cuir brun'
    },
    {
      name: 'Sacs à dos',
      image:
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&h=800&q=85',
      imageAlt: 'Sac à dos pratique pour les déplacements'
    },
    {
      name: 'Voyage',
      image:
        'https://images.pexels.com/photos/9391902/pexels-photo-9391902.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
      imageAlt: 'Sac de voyage noir avec des sangles orange'
    },
    {
      name: 'Accessoires',
      image:
        'https://images.pexels.com/photos/7952556/pexels-photo-7952556.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop',
      imageAlt: 'Portefeuilles et porte-cartes en cuir'
    }
  ];

  protected closeMenu(): void {
    this.menuOpen.set(false);
    this.categoryMenuOpen.set(false);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected openCategoryMenu(): void {
    this.categoryMenuOpen.set(true);
  }

  protected closeCategoryMenu(): void {
    this.categoryMenuOpen.set(false);
  }

  protected closeCategoryMenuOnFocusOut(event: FocusEvent): void {
    const dropdown = event.currentTarget;
    const nextFocusedElement = event.relatedTarget;

    if (dropdown instanceof HTMLElement && nextFocusedElement instanceof Node && dropdown.contains(nextFocusedElement)) {
      return;
    }

    this.closeCategoryMenu();
  }
}
