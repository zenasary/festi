/*
* File: app.config.ts
* Author: Saryeddine Zena
* Copyright: 2026, Saryeddine Zena
* Date: 2026-12-22
* Github: https://github.com/zenasary
* Licenc: MIT
*/

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()
  ]
};
