import { Component, inject, signal } from '@angular/core';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {
    this.errorMessage.set('');

    this.auth.login(username, password).subscribe({
      next: () => { this.router.navigate(['/dashboard']); },
      error: err => { this.errorMessage.set(err.message); }
    });
  }
}
