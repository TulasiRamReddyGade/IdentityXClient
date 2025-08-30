import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/components/login/login.component';
import { SignupComponent } from './features/auth/components/signup/signup.component';
import { AppComponent } from './app.component';
import { HomeComponent } from './features/admin/components/home/home.component';
import { authGuard } from './core/guards/auth.guard';
import { AdminComponent } from './features/admin/components/admin/admin.component';
import { ApplicationsComponent } from './features/admin/components/applications/applications.component';
import { UsersComponent } from './features/admin/components/users/users.component';
import { RolesComponent } from './features/admin/components/roles/roles.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: 'home',
        component: HomeComponent,
      },
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'applications',
        component: ApplicationsComponent,
      },
      {
        path: 'users',
        component: UsersComponent,
      },
      {
        path: 'roles',
        component: RolesComponent,
      },
    ],
  },
];
