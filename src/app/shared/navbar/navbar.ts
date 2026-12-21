import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Navbar {
  protected readonly cartCount = inject(CartService).itemCount;
  protected readonly menuOpen = signal(false);
  protected readonly categoryMenuOpen = signal(false);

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
