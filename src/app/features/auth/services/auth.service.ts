import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
} from '../auth.types';
import { url } from 'inspector';
import { environment } from '../../../environment/environment';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  login(requestBody: LoginRequest) {
    console.log(requestBody);
    const url = `${environment.BackendUrl}${environment.LoginEndpoint}`;
    return this.http.post<LoginResponse>(url, requestBody, {}).pipe(
      tap((data) => {
        console.log(data);
      })
    );
  }

  signup(requestBody: SignupRequest) {
    console.log(requestBody);
    const url = `${environment.BackendUrl}${environment.SignupEndpoint}`;
    return this.http.post<SignupResponse>(url, requestBody, {}).pipe(
      tap((data) => {
        console.log(data);
      })
    );
  }
}
