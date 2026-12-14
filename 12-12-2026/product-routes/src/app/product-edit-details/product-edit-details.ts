import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { ProductService } from '../product-service';

@Component({
  imports: [FormsModule],
  selector: 'app-product-edit-details',
  styleUrl: './product-edit-details.css',
  templateUrl: './product-edit-details.html',
})
export class ProductEditDetails {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  location = inject(Location);
  productService = inject(ProductService);

  productIdParams = this.activatedRoute.snapshot.paramMap.get('id');
  productId = this.productIdParams ? Number(this.productIdParams) : null;

  product = this.productService.getProductById(this.productId);

  update = () => {
    if (!this.productId || !this.product) return;
    this.productService.updateProduct(this.productId, this.product);
    this.router.navigate([`/products/${this.productId}`]);
  } 

  cancel = () => {
    this.location.back();
  }
}
