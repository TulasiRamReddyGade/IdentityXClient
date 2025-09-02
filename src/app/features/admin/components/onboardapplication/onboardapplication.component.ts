import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormArray,
} from '@angular/forms';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStepperModule } from '@angular/material/stepper';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import {
  ApplicationDataState,
  ApplicationRolesDataState,
} from '../../../../store/app.state';
import { v4 as uuidv4 } from 'uuid';
import { Store } from '@ngrx/store';
import { createApplicationAction } from '../../../../store/actions/applicationdata.action';
import { createRoleAction } from '../../../../store/actions/applicationRoleData.action';
import { applicationsSelector } from '../../../../store/selectors/applicationsdata.selectors';
import { applicationRolesSelector } from '../../../../store/selectors/applicationsrole.selectors';
import { Router } from '@angular/router';

@Component({
  selector: 'app-onboardapplication',
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
  imports: [
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    CommonModule,
  ],
  templateUrl: './onboardapplication.component.html',
  styleUrl: './onboardapplication.component.scss',
})
export class OnboardapplicationComponent {
  private _formBuilder = inject(FormBuilder);

  constructor(private store: Store, private router: Router) {
    // console.log(this.store);
  }
  // ngOnInit(): void {
  //   this.store.select(applicationsSelector).subscribe((x) => {
  //     console.log(x);
  //   });
  //   this.store.select(applicationRolesSelector).subscribe((x) => {
  //     console.log(x);
  //   });
  // }

  applicationFromGroup = this._formBuilder.group({
    applicationName: ['', Validators.required],
  });
  applicationRoleFormGroup = this._formBuilder.group({
    roles: this._formBuilder.array([this.createRoleControl()]),
  });

  get roles(): FormArray {
    return this.applicationRoleFormGroup.get('roles') as FormArray;
  }

  createRoleControl() {
    return this._formBuilder.control('', Validators.required);
  }

  addRole() {
    this.roles.push(this.createRoleControl());
    // console.log(this.roles);
  }

  removeRole(index: number) {
    if (this.roles.length > 1) {
      this.roles.removeAt(index);
    }
  }

  onSubmit() {
    if (
      this.applicationFromGroup.valid &&
      this.applicationRoleFormGroup.valid
    ) {
      const formData = {
        applicationName: this.applicationFromGroup.value.applicationName,
        roles: this.roles.value,
      };

      const applicationData: ApplicationDataState = {
        applicationName: this.applicationFromGroup.value.applicationName + '',
        id: uuidv4(),
        applicationNormalizedName: '',
        applicationCreatedOn: '',
        applicationUpdatedOn: '',
        applicationActive: true,
      };
      const rolesData: Array<ApplicationRolesDataState> = [];

      const temp = this.roles.value as string[];
      temp.forEach((x) => {
        rolesData.push({
          id: uuidv4(),
          applicationId: applicationData.id,
          roleName: x,
          normalizedRoleName: '',
          roleActive: true,
          createdOn: '',
          updatedOn: '',
        });
      });

      this.store.dispatch(
        createApplicationAction({ application: applicationData })
      );
      this.store.dispatch(createRoleAction({ roles: rolesData }));

      this.router.navigateByUrl('/admin/applications');

      console.log('Submitted Data:', applicationData, rolesData);
      // 👉 Here you can send it to an API with HttpClient
      // this.http.post('/api/applications', formData).subscribe(...);
    } else {
      alert('Please complete all required fields.');
    }
  }
}
