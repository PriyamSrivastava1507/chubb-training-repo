import { Component, signal } from '@angular/core';

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const initialProducts: Product[] = [
  {id: 101, name: 'Laptop', price: 85000, stock: 10},
  {id: 102, name: 'Smartphone', price: 45000, stock: 3},
  {id: 103, name: 'Keyboard', price: 30000, stock: 0},
  {id: 104, name: 'Monitor', price: 12000, stock: 15},
  {id: 105, name: 'Mouse', price: 1500, stock: 2}
];

@Component({
  imports: [],
  selector: 'app-product-list',
  styleUrls: ['./product-list.css'],
  templateUrl: './product-list.html',
})
export class ProductList {
  products = signal<Product[]>(initialProducts);
  
  showProducts = signal<boolean>(true);

  selectedCategory = signal<string>('Electronics');

  toggleProducts = () => {
    this.showProducts.update(v => !v);
  }

  changeCategory = (category: string) => {
    this.selectedCategory.set(category);
  }

  deleteProduct = (id: number) => {
    this.products.update(prev => prev.filter(product => product.id !== id));
  }

  clearAllProducts = () => {
    this.products.set([]);
  }

}
