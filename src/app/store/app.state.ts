export interface AuthState {
  token: string;
  email: string;
  name: string;
  tokenExpiration: Date;
  refreshToken: string;
  refreshTokenExpiration: Date;
}

export interface AppState {
  userLoggedIn: boolean;
  displaySideNav: boolean;
  hideSideNav: boolean;
}

export interface ApplicationDataState {
  applicationName: string;
  applicationId: string;
  applicationNormalizedName: string;
  applicationCreatedOn: string;
  applicationUpdatedOn: string;
  applicationActive: boolean;
}
