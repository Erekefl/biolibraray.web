import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStore } from '../../auth/data-access/auth.store';

export const IsLoggedOutGuard = () => {
  const router = inject(Router);
  const authStore = inject(AuthStore);

  if (!authStore.isAuthenticated()) {
    return true;
  }

  router.navigate(['/main']);
  return false;
};
