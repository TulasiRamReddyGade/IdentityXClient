import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ApplicationDataState } from '../app.state';

const applicationsDataFeatureSelector =
  createFeatureSelector<Array<ApplicationDataState>>('applicationData');

export const applicationsSelector = createSelector(
  applicationsDataFeatureSelector,
  (state) => {
    return state;
  }
);

export const selectionApplicationById = (id: string) => {
  return createSelector(applicationsDataFeatureSelector, (state) => {
    return state.find((x) => x.id == id);
  });
};
