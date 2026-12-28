import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { catchError, map, of } from 'rxjs';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    console.log(1);
    return true;
  }

  return authService.fetchMe().pipe(
    map((res) => {
      console.log(2);

      console.log('res', res);
      authService.userProfile.set(res.userName);

      console.log('Successfully fetched user profile');
      console.log(3);

      return true;
    }),
    catchError((error) => {
      console.log('Failed to fetch user profile', error);

      return of(router.createUrlTree(['/login']));
    }),
  );
};
