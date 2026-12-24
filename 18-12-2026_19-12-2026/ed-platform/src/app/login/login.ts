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

    if (this.auth.login(username, password)) {

      this.router.navigate(['/dashboard']);

    } else {

      this.errorMessage.set('Invalid username or password');

    }

  }
}
