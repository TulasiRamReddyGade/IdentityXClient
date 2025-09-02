// loading.component.ts
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import {
  ProgressSpinnerMode,
  MatProgressSpinnerModule,
} from '@angular/material/progress-spinner';
import { loadinSpinnerSelector } from '../../../store/selectors/app.selectors';
import { CommonModule } from '@angular/common';
import { DefaultvaluePipe } from '../../../core/pipes/defaultvalue.pipe';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss'],
  standalone: true,
  imports: [MatProgressSpinnerModule, CommonModule, DefaultvaluePipe],
})
export class LoadingComponent implements OnInit {
  isLoading: boolean = false;
  message: string = '';

  constructor(private store: Store) {}
  ngOnInit(): void {
    this.store.select(loadinSpinnerSelector).subscribe((x) => {
      this.isLoading = x.loadingSpinner;
      this.message = x.message;
    });
  }
}
