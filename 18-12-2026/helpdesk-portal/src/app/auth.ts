import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { catchError, switchMap, tap, throwError } from 'rxjs';

type LoginResponse = {
    accessToken: string;
}

type UserProfile = {
    id: number,
    username: string;
    firstName: string;
    role: string;
}

@Service()
export class Auth {
    http = inject(HttpClient);

    token = signal(localStorage.getItem('accessToken') ?? '');

    role = signal(localStorage.getItem('role') ?? '');

    id = signal(localStorage.getItem('id') ?? '');

    isLoggedIn = computed(() => this.token() !== '');

    login(username: string, password: string) {
        return this.http.post<LoginResponse>('https://dummyjson.com/auth/login',{ username, password }
        ).pipe(
            tap(response => {
                this.token.set(response.accessToken);
                localStorage.setItem('accessToken', response.accessToken);
            }),
            switchMap(() =>
                this.http.get<UserProfile>(
                    'https://dummyjson.com/auth/me'
            )),
            tap(profile => {
                this.role.set(profile.role);
                this.id.set(profile.id.toString());
                localStorage.setItem('role', profile.role);
                localStorage.setItem('id', profile.id.toString());
            }),

            catchError(error => {
                this.logout();

                return throwError(() => error);
            })
        );
    }

    logout() {
        this.token.set('');
        this.role.set('');
        this.id.set('');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('role');
        localStorage.removeItem('id');
    }

}
