import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { authReducer } from './store/reducers/auth.reducer';
import { appReducer } from './store/reducers/app.reducer';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { applicationDataReducer } from './store/reducers/applicationsdata.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(),
    provideStore({
      auth: authReducer,
      app: appReducer,
      applicationData: applicationDataReducer,
    }),
    provideCharts(withDefaultRegisterables()),
  ],
};
