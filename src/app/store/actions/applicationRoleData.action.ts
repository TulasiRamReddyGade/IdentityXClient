import { createAction, props } from '@ngrx/store';
import { ApplicationRolesDataState } from '../app.state';

export const createRoleAction = createAction(
  '[APPLICATION ROLE ACTION] create role action',
  props<{ roles: Array<ApplicationRolesDataState> }>()
);
