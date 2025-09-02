export interface AuthState {
  token: string;
  email: string;
  name: string;
  tokenExpiration: Date;
}

export interface AppState {
  userLoggedIn: boolean;
  displaySideNav: boolean;
  hideSideNav: boolean;
  snackBarContent: string;
  snackBarDuration: number;
  displayLoadingSpinner: boolean;
  loadingSpinnerMessage: string;
}

export interface ApplicationDataState {
  applicationName: string;
  id: string;
  applicationNormalizedName: string;
  applicationCreatedOn: string;
  applicationUpdatedOn: string;
  applicationActive: boolean;
}

export interface ApplicationRolesDataState {
  id: string;
  applicationId: string;
  roleName: string;
  normalizedRoleName: string;
  roleActive: boolean;
  createdOn: string;
  updatedOn: string;
}
