import { createAction, props } from '@ngrx/store';
import { ApplicationDataState } from '../app.state';

export const createApplicationAction = createAction(
  '[Application State] create application action',
  props<{ application: ApplicationDataState }>()
);

export const updateApplicationByIdAction = createAction(
  '[Application State] updating application by id',
  props<{ application: ApplicationDataState }>()
);
