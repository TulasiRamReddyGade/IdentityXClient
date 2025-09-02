import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ApplicationRolesDataState } from '../app.state';
import { stat } from 'fs';

const applicationRoleFeatureSelector =
  createFeatureSelector<Array<ApplicationRolesDataState>>('applicationRole');

export const applicationRolesSelector = createSelector(
  applicationRoleFeatureSelector,
  (state) => state
);
