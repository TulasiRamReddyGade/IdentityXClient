import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { userLoggedInSelector } from '../../../store/selectors/app.selectors';
import { Observable, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { toggleSideNavAction } from '../../../store/actions/app.action';
import { MatBadgeModule } from '@angular/material/badge';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-header',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    CommonModule,
    MatBadgeModule,
    MatListModule,
  ],
  templateUrl: './headers.component.html',
  styleUrl: './headers.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  subscriptions: Array<Subscription> = [];

  userLoggedIn: boolean = false;

  constructor(private store: Store) {}
  ngOnDestroy(): void {
    this.subscriptions.forEach((x) => x.unsubscribe());
  }

  ngOnInit(): void {
    let userLoggedInObservable = this.store
      .select(userLoggedInSelector)
      .subscribe((x) => {
        this.userLoggedIn = x;
      });
    this.subscriptions.push(userLoggedInObservable);
  }

  toggleSideNav() {
    this.store.dispatch(toggleSideNavAction());
  }
}
