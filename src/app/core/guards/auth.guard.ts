import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { userLoggedInSelector } from '../../store/selectors/app.selectors';
import { map, Observable, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state): Observable<boolean> => {
  const store = inject(Store);
  const router = inject(Router);
  return store.select(userLoggedInSelector).pipe(
    map((data) => {
      if (!data) {
        router.navigateByUrl('/login');
      }
      return data;
    })
  );
};
