import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PRODUCTS } from '../../core/data/products';
import { CartService } from '../../core/services/cart.service';
import { ProductCard } from './product-card';

registerLocaleData(localeFr);

describe('ProductCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('confirms when a product is added to the cart', async () => {
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', PRODUCTS[0]);
    await fixture.whenStable();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.product-card__add').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent).toContain(
      'a bien été ajouté au panier'
    );
    expect(fixture.nativeElement.querySelector('.product-card__add').textContent).toContain('✓');
    expect(TestBed.inject(CartService).itemCount()).toBe(1);
  });
});
