import {
  HttpErrorResponse,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { tokenSelector } from '../../store/selectors/auth.selectors';
import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  switchMap,
  take,
  throwError,
} from 'rxjs';
import { AuthService } from '../../features/auth/services/auth.service';
import { AuthState } from '../../store/app.state';
import { setAuthAction } from '../../store/actions/auth.actions';
import { environment } from '../../environment/environment';

let isRefreshing = false;
const refreshSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
) => {
  const store = inject(Store);
  const authService = inject(AuthService);

  if (req.url.includes(environment.RefreshTokenEndPoint)) {
    return next(req);
  }

  return store.select(tokenSelector).pipe(
    take(1),
    switchMap((token) => {
      const cloneRequest =
        token.length > 0
          ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
          : req;

      return next(cloneRequest).pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status !== 401) {
            return throwError(() => error);
          }

          if (!isRefreshing) {
            isRefreshing = true;
            refreshSubject.next(null);

            return authService.refreshAccessTokens().pipe(
              switchMap((newToken) => {
                if (!newToken.token) {
                  return throwError(() => error);
                }

                const authState: AuthState = {
                  token: newToken.token,
                  email: newToken.email,
                  name: newToken.name,
                  tokenExpiration: newToken.tokenExpiration,
                };

                //store.dispatch(setAuthAction({ auth: authState }));

                refreshSubject.next(newToken.token);

                const retried = req.clone({
                  setHeaders: { Authorization: `Bearer ${newToken.token}` },
                });

                return next(retried);
              }),
              finalize(() => (isRefreshing = false))
            );
          } else {
            return refreshSubject.pipe(
              filter((t) => t !== null),
              take(1),
              switchMap((t) => {
                const retried = req.clone({
                  setHeaders: { Authorization: `Bearer ${t}` },
                });
                return next(retried);
              })
            );
          }
        })
      );
    })
  );
};
