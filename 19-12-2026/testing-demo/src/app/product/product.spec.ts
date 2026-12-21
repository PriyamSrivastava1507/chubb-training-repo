import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';
import { describe, it, expect, vi } from 'vitest';

describe('Product Component', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;

  let mockDiscountService: {
    getDiscountPercentage: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    mockDiscountService = {
      getDiscountPercentage: vi.fn()
    };

    TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        {
          provide: Discount,
          useValue: mockDiscountService
        }
      ]
    });

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
  });

  it.each([
    [10, 1800],
    [25, 1500],
    [0, 2000],
    [50, 1000],
    [100, 0] 
  ])(
    'should calculate discounted price correctly for %i% discount',
    (percentage, expectedPrice) => {
      mockDiscountService.getDiscountPercentage.mockReturnValue(percentage);
      component.calculateFinalPrice();
      expect(component.finalPrice).toBe(expectedPrice);
    }
  )
});
