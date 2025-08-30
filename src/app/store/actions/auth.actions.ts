import { createAction, props } from '@ngrx/store';
import { AuthState } from '../app.state';

export const setAuthAction = createAction(
  '[AUTH STATE] Set auth state',
  props<{ auth: AuthState }>()
);
