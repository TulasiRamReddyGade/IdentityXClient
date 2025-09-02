import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../app.state';
import { setAuthAction } from '../actions/auth.actions';

const intialState: AuthState = {
  email: '',
  name: '',
  token: '',
  tokenExpiration: new Date(),
};

export const authReducer = createReducer(
  intialState,
  on(setAuthAction, (state, { auth }) => {
    return {
      ...state,
      email: auth.email,
      name: auth.name,

      token: auth.token,
      tokenExpiration: auth.tokenExpiration,
    };
  })
);
