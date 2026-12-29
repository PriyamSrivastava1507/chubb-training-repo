
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../product-service';
import type { Product as ProductType } from '../product-service';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  private productService = inject(ProductService);

  products = signal<ProductType[]>([]);
  message = signal<string>('');
  loading = signal<boolean>(true);

  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading.set(true);

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to load products. Check whether the API is running.');
        this.loading.set(false);
      }
    });
  }

  deleteProduct(id: number) {

    const confirmed = confirm('Are you sure you want to delete this product?');

    if (!confirmed) return;

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products.update(current =>
          current.filter(product => product.id !== id)
        );

        this.message.set('Product deleted successfully.');
      },
      error: (error) => {
        console.error(error);
        this.message.set('Failed to delete product.');
      }
    });
  }
}
