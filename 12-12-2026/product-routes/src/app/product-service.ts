import { Service, signal } from '@angular/core';

export type Product = {
    id: number;
    name: string;
    price: number;
}
    
@Service()
export class ProductService {
    private mockDB: Product[] = [
        { id: 101, name: 'Laptop', price: 55000},
        { id: 102, name: 'Smartphone', price: 25000},
        { id: 103, name: 'Tablet', price: 15000},
        { id: 104, name: 'Monitor', price: 12000},
        { id: 105, name: 'Keyboard', price: 2000},
        { id: 106, name: 'Mouse', price: 1000},
        { id: 107, name: 'Printer', price: 8000},
        { id: 108, name: 'Scanner', price: 6000}
    ]

    private _products = signal<Product[]>([...this.mockDB]);
    readonly products = this._products.asReadonly();

    getProducts = () => this.products();

    getProductById = (id: number | null) => {
        if (!id || isNaN(id)) return null;
        return this.products().find(p => p.id === id)
    };

    addProduct = (product: Product) => {
        this.mockDB = [...this.mockDB, product];
        this._products.update(p => [...p, product])
    };

    updateProduct = (id: number, updatedProduct: Product) => {
        this.mockDB = this.mockDB.map(p => p.id === id ? updatedProduct : p);
        this._products.update(p => p.map(p => p.id === id ? updatedProduct : p));
    };

    deleteProduct = (id: number) => {
        this.mockDB = this.mockDB.filter(p => p.id !== id);
        this._products.update(p => p.filter(p => p.id !== id));
    };
}
