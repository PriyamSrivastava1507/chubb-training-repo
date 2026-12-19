import { Component, inject } from '@angular/core';
import { Auth } from '../auth';

@Component({
  imports: [],
  selector: 'app-user-profile',
  styleUrl: './user-profile.css',
  templateUrl: './user-profile.html',
})
export class UserProfile {
  auth = inject(Auth);

  currentUser = this.auth.user;
}
