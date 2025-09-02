import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from '../app.state';

const appstateFeatureSeletor = createFeatureSelector<AppState>('app');

export const userLoggedInSelector = createSelector(
  appstateFeatureSeletor,
  (state) => state.userLoggedIn
);

export const navbarPropertiesSelector = createSelector(
  appstateFeatureSeletor,
  (state) => {
    return {
      displaySideNav: state.displaySideNav,
      hideSideNav: state.hideSideNav,
    };
  }
);

export const snackBarSelector = createSelector(
  appstateFeatureSeletor,
  (state) => {
    return {
      snackBarContent: state.snackBarContent,
      snackBarDuration: state.snackBarDuration,
    };
  }
);

export const loadinSpinnerSelector = createSelector(
  appstateFeatureSeletor,
  (state) => {
    return {
      message: state.loadingSpinnerMessage,
      loadingSpinner: state.displayLoadingSpinner,
    };
  }
);
