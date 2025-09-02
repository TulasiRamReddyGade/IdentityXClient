import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../auth.types';
import { environment } from '../../../../environment/environment';
import { AuthState } from '../../../../store/app.state';
import { Store } from '@ngrx/store';
import { setAuthAction } from '../../../../store/actions/auth.actions';
import { Route, Router } from '@angular/router';
import {
  setSnackBarContentAction,
  setUserLoggedInAction,
} from '../../../../store/actions/app.action';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginForm!: FormGroup;

  constructor(
    private authService: AuthService,
    private store: Store,
    private router: Router
  ) {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
      ]),
    });
  }

  loginFormSubmitHandler() {
    if (this.loginForm.valid) {
      const requestBody: LoginRequest = {
        email: this.loginForm.value['email'],
        password: this.loginForm.value['password'],
        roleId: environment.RoleId,
        applicationId: environment.ApplicationnId,
      };
      this.authService.login(requestBody).subscribe({
        next: (data) => {
          setTimeout(() => {
            this.router.navigateByUrl('/admin');
          }, 2000);
          
        },
        error: (err: HttpErrorResponse) => {
          console.log(err);
          this.store.dispatch(
            setSnackBarContentAction({
              content: err.error['Message'],
              duration: 7,
            })
          );
        },
      });
    }
  }
}
