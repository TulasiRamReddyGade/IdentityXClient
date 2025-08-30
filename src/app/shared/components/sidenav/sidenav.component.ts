import {
  AfterViewChecked,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { Store } from '@ngrx/store';
import { navbarPropertiesSelector } from '../../../store/selectors/app.selectors';
import { Subscription } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  imports: [MatSidenavModule, MatButtonModule, MatListModule, RouterModule],
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.scss',
})
export class SidenavComponent implements OnInit, OnDestroy {
  subsriptions: Array<Subscription> = [];
  displaySideNav: boolean = false;
  hideSideNav: boolean = false;

  constructor(private store: Store) {}
  ngOnDestroy(): void {
    this.subsriptions.forEach((x) => x.unsubscribe());
  }
  ngOnInit(): void {
    let navbarPropertiesSubsription = this.store
      .select(navbarPropertiesSelector)
      .subscribe((x) => {
        this.displaySideNav = x.displaySideNav;
        this.hideSideNav = x.hideSideNav;
        console.log(x);
      });
    this.subsriptions.push(navbarPropertiesSubsription);
  }
}
