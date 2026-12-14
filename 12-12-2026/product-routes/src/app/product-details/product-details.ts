import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product-service';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  productService = inject(ProductService);
  
  productIDParams: string | null = this.activatedRoute.snapshot.paramMap.get('id');
  productID: number | null = this.productIDParams ? Number(this.productIDParams) : null;

  product = this.productService.getProductById(this.productID);

  goToProducts = () => {
    this.router.navigate(['/products']);
  }

  goToEdit = () => {
    this.router.navigate([`/products/${this.productID}/edit`]);
  }
}
