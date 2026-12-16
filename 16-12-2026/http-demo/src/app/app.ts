import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './users/users';
import { Posts } from './posts/posts';
import { UserSearch } from './user-search/user-search';

@Component({
  imports: [RouterOutlet, Users, Posts, UserSearch],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
