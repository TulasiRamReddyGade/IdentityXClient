import { createReducer, on } from '@ngrx/store';
import { ApplicationRolesDataState } from '../app.state';
import { createRoleAction } from '../actions/applicationRoleData.action';
import { v4 as uuidv4 } from 'uuid';

const intialState: Array<ApplicationRolesDataState> = [];

export const applicationRoleDataReducer = createReducer(
  intialState,
  on(createRoleAction, (state, prop) => {
    let temp: ApplicationRolesDataState[] = [];
    prop.roles.forEach((x) => {
      const temp1 = { ...x };
      temp1.createdOn = Date.UTC.toString();
      temp1.updatedOn = Date.UTC.toString();
      temp1.normalizedRoleName = x.roleName.toUpperCase();
      temp1.roleActive = true;
      temp.push(temp1);
    });
    return [...state, ...temp];
  })
);
