import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home},
    { 
        path: 'dashboard',
        canActivate: [authGuard], 
        loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
        children: [
            { path: 'me/tickets', loadComponent: () => import('./tickets/tickets').then(m => m.Tickets) },
            { path: 'me/summary', loadComponent: () => import('./summary/summary').then(m => m.Summary) },
            { path: 'admin/tickets', canActivate: [adminGuard], loadComponent: () => import('./tickets-admin/tickets-admin').then(m => m.TicketsAdmin) },
            { path: 'admin/summary', canActivate: [adminGuard], loadComponent: () => import('./summary-admin/summary-admin').then(m => m.SummaryAdmin) }
        ]
    },
    { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
    { path: 'admin', canActivate: [adminGuard], loadComponent: () => import('./admin/admin').then(m => m.Admin) },
    { path: 'access-denied', loadComponent: () => import('./access-denied/access-denied').then(m => m.AccessDenied) },
    { path: '**', component: NotFound }
];
