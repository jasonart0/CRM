import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app-routing.module';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideZoneChangeDetection } from '@angular/core';
import { provideAutoNavigatorConfig } from 'auto-navigator';
import { navigatorConfig } from './navigator.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAutoNavigatorConfig(navigatorConfig),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync()
  ]
};
