import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { applicationsSelector } from '../../../../store/selectors/applicationsdata.selectors';
import { ApplicationDataState } from '../../../../store/app.state';
import { Subscription } from 'rxjs';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-applicationstable',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './applicationstable.component.html',
  styleUrl: './applicationstable.component.scss',
})
export class ApplicationstableComponent
  implements AfterViewInit, OnInit, OnDestroy
{
  subscriptions: Subscription[] = [];

  applications: ApplicationDataState[] = [];

  displayedColumns: string[] = [
    'id',
    'applicationNormalizedName',
    'applicationActive',
    'actions',
  ];
  dataSource!: MatTableDataSource<ApplicationDataState>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private store: Store) {
    this.dataSource = new MatTableDataSource(this.applications);
  }
  ngOnDestroy(): void {
    this.subscriptions.forEach((x) => x.unsubscribe());
  }
  ngOnInit(): void {}

  ngAfterViewInit() {
    const applicationSelectorSub = this.store
      .select(applicationsSelector)
      .subscribe((x) => {
        this.applications = x;
        // console.log(x);
        this.dataSource.data = x;
      });
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.subscriptions.push(applicationSelectorSub);
    // console.log(this.applications);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}
