import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';
import { ProductEditDetails } from './product-edit-details/product-edit-details';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'about', component: About},
    {path: 'products', component: Products},
    {path: 'products/:id', component: ProductDetails},
    {path: 'products/:id/edit', component: ProductEditDetails },
    {path: '**', component: NotFound}
];
