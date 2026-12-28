import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  const clonedRequest = req.clone({
    withCredentials: true,
  });

  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {

      switch (error.error.statusCode) {
        case 401: {
          console.log('router.createUrlTree([login]);');
          router.navigate(['/login']);
          break;
        }
      }

      return throwError(() => error);
    }),
  );
};
