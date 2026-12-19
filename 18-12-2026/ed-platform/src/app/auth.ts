import { Service, signal } from '@angular/core';

export type UserInfo = {
    id: number;
    name: string;
    password: string;
    email: string;
};

@Service()
export class Auth {
    users = signal<UserInfo[]>([
        { id: 1, name: 'admin', password: 'admin', email: 'admin@example.com' },
        { id: 2, name: 'user', password: 'user', email: 'user@example.com' },
        { id: 3, name: 'guest', password: 'guest', email: 'guest@example.com' },
        { id: 4, name: 'Emily Johnson', password: 'emily123', email: 'emily@example.com' },
        { id: 5, name: 'John Doe', password: 'john123', email: 'john@example.com' },
        { id: 6, name: 'Denji', password: 'denji123', email: 'denji@example.com' }
    ]);
     
    isLoggedIn = signal<boolean>(false);
    user = signal<UserInfo | null>(null);

    login(name: string, password: string){
        const user = this.users().find(u => u.name === name && u.password === password);

        if (user) {
            this.isLoggedIn.set(true);
            this.user.set(user);
            return true;
        }

        return false;
    }

    logout() {
        this.isLoggedIn.set(false);
        this.user.set(null);
    }
}
