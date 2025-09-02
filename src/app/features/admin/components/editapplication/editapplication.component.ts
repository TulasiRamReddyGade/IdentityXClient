import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectionApplicationById } from '../../../../store/selectors/applicationsdata.selectors';
import { ApplicationDataState } from '../../../../store/app.state';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { updateApplicationByIdAction } from '../../../../store/actions/applicationdata.action';

@Component({
  selector: 'app-editapplication',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatSlideToggleModule,
  ],
  templateUrl: './editapplication.component.html',
  styleUrl: './editapplication.component.scss',
})
export class EditapplicationComponent implements OnInit {
  application: ApplicationDataState = {
    applicationName: '',
    id: '',
    applicationNormalizedName: '',
    applicationCreatedOn: '',
    applicationUpdatedOn: '',
    applicationActive: false,
  };

  editApplicationFormGroup!: FormGroup;

  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.editApplicationFormGroup = new FormGroup({
      name: new FormControl('', [Validators.required]),
      isActive: new FormControl(false),
    });
  }
  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id != null) {
        this.store
          .select(selectionApplicationById(id))
          .subscribe((x) => this.assignApplication(x));
      }
    });
  }

  private assignApplication(x: ApplicationDataState | undefined) {
    if (x) {
      this.application = x;
      this.editApplicationFormGroup.setValue({
        name: x.applicationName,
        isActive: x.applicationActive,
      });
    }
  }

  saveApplication() {
    if (this.editApplicationFormGroup.valid) {
      this.application = {
        ...this.application,
        applicationName: this.editApplicationFormGroup.get('name')?.value,
        applicationActive: this.editApplicationFormGroup.get('isActive')?.value,
        applicationNormalizedName: `${
          this.editApplicationFormGroup.get('name')?.value
        }`.toLowerCase(),
      };

      this.store.dispatch(
        updateApplicationByIdAction({ application: this.application })
      );
      this.router.navigateByUrl('/admin/applications');
    } else {
      alert(this.editApplicationFormGroup.errors);
    }
  }
}
