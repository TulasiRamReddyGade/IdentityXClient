export interface LoginRequest {
  email: string;
  password: string;
  roleId: string;
  applicationId: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  name: string;
  tokenExpiration: Date;
  refreshToken: string;
  refreshTokenExpiration: Date;
}

export interface SignupRequest {
  personName: string;
  email: string;
  password: string;
  phoneNumber: string;
  applicationId: string;
  roleId: string;
}

export interface SignupResponse {
  token: string;
  email: string;
  name: string;
  tokenExpiration: Date;
  refreshToken: string;
  refreshTokenExpiration: Date;
}

export interface RefreshTokenResponse {
  token: string;
  email: string;
  name: string;
  tokenExpiration: Date;
}
