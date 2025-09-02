import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SignupRequest } from '../../auth.types';
import { environment } from '../../../../environment/environment';
import { AuthService } from '../../services/auth.service';
import { Store } from '@ngrx/store';
import { setAuthAction } from '../../../../store/actions/auth.actions';
import { AuthState } from '../../../../store/app.state';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { setSnackBarContentAction } from '../../../../store/actions/app.action';

@Component({
  selector: 'app-signup',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss',
})
export class SignupComponent {
  signupFormGroup!: FormGroup;

  constructor(
    private authService: AuthService,
    private store: Store,
    private router: Router
  ) {
    this.signupFormGroup = new FormGroup({
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
      ]),
      confirmPassword: new FormControl('', [confirmPasswordValidator]),
      mobileNumber: new FormControl('', [Validators.required]),
    });
  }

  signupFormSubmitHandler() {
    if (this.signupFormGroup.valid) {
      console.log(this.signupFormGroup.value);
      const requestBody: SignupRequest = {
        applicationId: environment.ApplicationnId,
        roleId: environment.RoleId,
        email: this.signupFormGroup.value['email'],
        password: this.signupFormGroup.value['password'],
        personName: this.signupFormGroup.value['name'],
        phoneNumber: this.signupFormGroup.value['mobileNumber'],
      };
      this.authService.signup(requestBody).subscribe({
        next: (result) => {
          //console.log(result);
          this.router.navigateByUrl('/admin');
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

function confirmPasswordValidator(
  control: AbstractControl
): { [key: string]: any } | null {
  if (control.value !== control.parent?.value['password']) {
    return { invalidValue: true };
  }
  return null;
}
