import { Component, inject, signal } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  discountService = inject(Discount);
  price = 2000;
  finalPrice = signal<number>(this.price);

  calculateFinalPrice() {
    this.finalPrice.set(
      this.price - (this.price * this.discountService.getDiscountPercentage() / 100)
    );
  }

}
