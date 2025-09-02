import { createReducer, on } from '@ngrx/store';
import { AppState } from '../app.state';
import {
  setLoadingSpinnerMessageAction,
  setLoadinSpinnerDisplayAction,
  setSnackBarContentAction,
  setUserLoggedInAction,
  toggleSideNavAction,
} from '../actions/app.action';

const intalState: AppState = {
  userLoggedIn: false,
  displaySideNav: true,
  hideSideNav: false,
  snackBarContent: 'Hello! Welcome to IdentityX Portal ',
  snackBarDuration: 3,
  displayLoadingSpinner: false,
  loadingSpinnerMessage: '',
}; // TODO Set to false

export const appReducer = createReducer(
  intalState,
  on(setUserLoggedInAction, (state, { userLoggedIn }) => {
    return {
      ...state,
      userLoggedIn: userLoggedIn,
    };
  }),
  on(toggleSideNavAction, (state) => {
    return { ...state, hideSideNav: !state.hideSideNav };
  }),
  on(setSnackBarContentAction, (state, prop) => {
    return {
      ...state,
      snackBarContent: prop.content,
      snackBarDuration: prop.duration,
    };
  }),
  on(setLoadingSpinnerMessageAction, (state, prop) => {
    return { ...state, loadingSpinnerMessage: prop.message };
  }),
  on(setLoadinSpinnerDisplayAction, (state, prop) => {
    return { ...state, displayLoadingSpinner: prop.displaySpinner };
  })
);
