import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './auth';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  auth = inject(Auth);
  router = inject(Router);

  isLoggedIn = computed(() => this.auth.isLoggedIn());

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
