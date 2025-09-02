import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/headers/headers.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SidenavComponent } from './shared/components/sidenav/sidenav.component';
import { Store } from '@ngrx/store';
import { snackBarSelector } from './store/selectors/app.selectors';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarComponent } from './shared/components/snackbar/snackbar.component';
import {
  setLoadinSpinnerDisplayAction,
  setSnackBarContentAction,
} from './store/actions/app.action';
import { LoadingComponent } from './shared/components/loading/loading.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    MatSidenavModule,
    SidenavComponent,
    LoadingComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'IdentityX.Client';

  private _snackBar = inject(MatSnackBar);

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.select(snackBarSelector).subscribe((x) => {
      if (x.snackBarContent !== '') {
        this._snackBar.openFromComponent(SnackbarComponent, {
          duration: x.snackBarDuration * 1000,
          data: x.snackBarContent,
          horizontalPosition: 'end',
          verticalPosition: 'top',
          panelClass: ['custom-snackbar'],
        });
        this.store.dispatch(
          setSnackBarContentAction({ content: '', duration: 0 })
        );
      }
    });

    // this.store.dispatch(
    //   setLoadinSpinnerDisplayAction({ displaySpinner: true })
    // );
  }
}
