import { Component, inject } from '@angular/core';
import { ProductService } from '../product-service';
import type { Product } from '../product-service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
    productService = inject(ProductService);
    router = inject(Router);

    products = this.productService.products;

    newProduct: Product = { id: 0, name: '', price: 0 };

    addProduct = (product: Product) => {
        this.productService.addProduct(product);
        this.newProduct = { id: 0, name: '', price: 0 }; 
    };

    goToEdit = (id: number) => {
        this.router.navigate([`/products/${id}/edit`]);
    };
    
    deleteProduct = (id: number) => {
        this.productService.deleteProduct(id);
    };
}
