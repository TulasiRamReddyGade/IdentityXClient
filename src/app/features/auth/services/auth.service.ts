import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  LoginRequest,
  LoginResponse,
  RefreshTokenResponse,
  SignupRequest,
  SignupResponse,
} from '../auth.types';
import { url } from 'inspector';
import { environment } from '../../../environment/environment';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { setAuthAction } from '../../../store/actions/auth.actions';
import { setUserLoggedInAction } from '../../../store/actions/app.action';
import { AuthState } from '../../../store/app.state';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private channel = new BroadcastChannel('auth');

  constructor(private http: HttpClient, private store: Store) {}

  login(requestBody: LoginRequest) {
    //console.log(requestBody);
    const url = `${environment.BackendUrl}${environment.LoginEndpoint}`;
    return this.http
      .post<LoginResponse>(url, requestBody, { withCredentials: true })
      .pipe(
        tap((res) => {
          console.log(res);
          const authState: AuthState = {
            token: res.token,
            email: res.email,
            name: res.name,
            tokenExpiration: res.tokenExpiration,
          };
          this.store.dispatch(setAuthAction({ auth: authState }));
          this.store.dispatch(setUserLoggedInAction({ userLoggedIn: true }));
        })
      );
  }

  signup(requestBody: SignupRequest) {
    //console.log(requestBody);
    const url = `${environment.BackendUrl}${environment.SignupEndpoint}`;
    return this.http
      .post<SignupResponse>(url, requestBody, { withCredentials: true })
      .pipe(
        catchError((x) => {
          console.log(x);
          return throwError(() => x);
        }),
        tap((res) => {
          const authState: AuthState = {
            token: res.token,
            email: res.email,
            name: res.name,
            tokenExpiration: res.tokenExpiration,
          };
          this.store.dispatch(setAuthAction({ auth: authState }));
        })
      );
  }
  refreshAccessTokens(): Observable<RefreshTokenResponse> {
    const url = `${environment.BackendUrl}${environment.RefreshTokenEndPoint}`;
    return this.http
      .get<RefreshTokenResponse>(url, { withCredentials: true })
      .pipe(
        catchError((x) => {
          console.log(x);
          return throwError(() => x);
        }),
        tap((res) => {
          const authState: AuthState = {
            token: res.token,
            email: res.email,
            name: res.name,
            tokenExpiration: res.tokenExpiration,
          };
          this.store.dispatch(setAuthAction({ auth: authState }));
        })
      );
  }
}
