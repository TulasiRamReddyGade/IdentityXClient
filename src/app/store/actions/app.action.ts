import { createAction, props } from '@ngrx/store';

export const setUserLoggedInAction = createAction(
  '[APP STATE] set user logged in action',
  props<{ userLoggedIn: boolean }>()
);

export const toggleSideNavAction = createAction('[APP STATE] toggle sidenav');

export const setSnackBarContentAction = createAction(
  '[APP STATE] snackbar content update',
  props<{ content: string; duration: number }>()
);

export const setLoadingSpinnerMessageAction = createAction(
  '[APP STATE] update message in loading spinner',
  props<{ message: string }>()
);

export const setLoadinSpinnerDisplayAction = createAction(
  '[APP STATE] update display loadin spinner',
  props<{ displaySpinner: boolean }>()
);
