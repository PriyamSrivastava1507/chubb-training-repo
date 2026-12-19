import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from './auth';
import { Router } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if(!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  else if(auth.role() !== 'admin') {
    return router.createUrlTree(['/access-denied']);
  }
  
  return true;
};
