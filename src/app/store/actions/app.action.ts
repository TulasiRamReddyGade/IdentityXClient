import { createAction, props } from '@ngrx/store';

export const setUserLoggedInAction = createAction(
  '[APP STATE] set user logged in action',
  props<{ userLoggedIn: boolean }>()
);

export const toggleSideNavAction = createAction('[APP STATE] toggle sidenav');
