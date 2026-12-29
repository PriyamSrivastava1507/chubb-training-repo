import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'employees', loadComponent: () => import('./employee/employee').then(m => m.Employee)},
    {path: 'employees/add', loadComponent: () => import('./add-employee/add-employee').then(m => m.AddEmployee)},
    {path: 'employee/:id', loadComponent: () => import('./employee-details/employee-details').then(m => m.EmployeeDetails)},
    {path: 'contact-us', loadComponent: () => import('./contact-us/contact-us').then(m => m.ContactUs)},
    {path: '**', loadComponent: () => import('./not-found/not-found').then(m => m.NotFound)}
];
