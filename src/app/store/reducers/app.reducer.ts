import { createReducer, on } from '@ngrx/store';
import { AppState } from '../app.state';
import {
  setUserLoggedInAction,
  toggleSideNavAction,
} from '../actions/app.action';

const intalState: AppState = {
  userLoggedIn: true,
  displaySideNav: true,
  hideSideNav: false,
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
  })
);
