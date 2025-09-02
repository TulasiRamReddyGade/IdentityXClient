import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AuthState } from '../app.state';

const authFeatureSelector = createFeatureSelector<AuthState>('auth');

export const authSelector = createSelector(
  authFeatureSelector,
  (state) => state
);

export const tokenSelector = createSelector(authFeatureSelector, (state)=>{
  return state.token;
})
