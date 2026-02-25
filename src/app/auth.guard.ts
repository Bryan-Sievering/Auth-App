import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // If the user signal is empty, redirect to login
  if (auth.currentUser()) {
    return true;
  }
  return router.parseUrl('/login');
};
