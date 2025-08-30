import { createAction, props } from '@ngrx/store';
import { ApplicationDataState } from '../app.state';

export const createApplication = createAction(
  '[Application State] create application action',
  props<{ application: ApplicationDataState }>()
);
