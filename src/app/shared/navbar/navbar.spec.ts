import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('opens over the category panel and closes immediately on exit', async () => {
    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();
    fixture.detectChanges();

    const dropdown = fixture.nativeElement.querySelector('.nav-dropdown') as HTMLElement;
    const categoryMenu = fixture.nativeElement.querySelector('.nav-dropdown__menu') as HTMLElement;
    dropdown.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(categoryMenu.classList).toContain('nav-dropdown__menu--open');

    categoryMenu.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(categoryMenu.classList).toContain('nav-dropdown__menu--open');

    dropdown.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(categoryMenu.classList).not.toContain('nav-dropdown__menu--open');
  });
});
