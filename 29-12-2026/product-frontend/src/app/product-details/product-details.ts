
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../product-service';
import type { Product } from '../product-service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  product = signal<Product | null>(null);
  loading = signal<boolean>(true);
  message = signal<string>('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.message.set('Invalid product ID.');
      this.loading.set(false);
      return;
    }

    this.loadProduct(id);
  }

  loadProduct(id: number) {

    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.product.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Product not found or unable to load product.');
        this.loading.set(false);
      }
    });

  }
}
