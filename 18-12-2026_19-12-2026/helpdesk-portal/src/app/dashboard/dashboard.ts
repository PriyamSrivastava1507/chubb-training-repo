import { Component, inject } from '@angular/core';
import { Auth } from '../auth';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  auth = inject(Auth);
  role = this.auth.role;
}
