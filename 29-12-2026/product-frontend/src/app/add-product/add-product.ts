
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../product-service';
import type { Product } from '../product-service';

@Component({
  selector: 'app-add-product',
  imports: [FormsModule, RouterLink],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEditMode = signal<boolean>(false);
  loading = signal<boolean>(false);
  message = signal<string>('');

  product: Product = {
    title: '',
    description: '',
    category: '',
    price: 0,
    stock: 0,
    thumbnail: ''
  };

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id > 0) {
      this.isEditMode.set(true);
      this.loadProduct(id);
    }
  }

  loadProduct(id: number) {
    this.loading.set(true);

    this.productService.getProductById(id).subscribe({
      next: (data) => {
        this.product = data;
        this.loading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Unable to load product.');
        this.loading.set(false);
      }
    });
  }

  saveProduct() {

    if (
      !this.product.title.trim() ||
      !this.product.category.trim() ||
      this.product.price < 0 ||
      this.product.stock < 0
    ) {
      this.message.set('Please enter valid product details.');
      return;
    }

    if (this.isEditMode()) {
      this.updateProduct();
    } else {
      this.createProduct();
    }
  }

  createProduct() {

    const { id, ...newProduct } = this.product;

    this.productService.createProduct(newProduct).subscribe({
      next: () => {
        alert('Product added successfully!');
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Failed to add product.');
      }
    });
  }

  updateProduct() {

    const id = this.product.id;

    if (!id) {
      this.message.set('Invalid product ID.');
      return;
    }

    this.productService.updateProduct(id, this.product).subscribe({
      next: () => {
        alert('Product updated successfully!');
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error(error);
        this.message.set('Failed to update product.');
      }
    });
  }
}
