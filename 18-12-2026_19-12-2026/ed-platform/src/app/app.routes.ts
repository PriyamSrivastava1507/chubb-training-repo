import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { Dashboard } from './dashboard/dashboard';
import { CourseDetails } from './course-details/course-details';
import { UserProfile } from './user-profile/user-profile';
import { Progress } from './progress/progress';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: 'home', component: Home },
    {path: 'courses', component: Courses},
    {path: 'courses/:id', component: CourseDetails},
    {
        path: 'dashboard',
        canActivate: [authGuard], 
        component: Dashboard,
        children: [
            {path: '', redirectTo: 'profile/me', pathMatch: 'full'},
            {path: 'profile/me', component: UserProfile},
            {path: 'progress', component: Progress}
        ]
    },
    {path: 'login', component: Login}
];
