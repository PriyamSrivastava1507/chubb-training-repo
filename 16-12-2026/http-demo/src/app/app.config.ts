import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loggingInterceptor } from './logging-interceptor';
import { headerInterceptor } from './header-interceptor-interceptor';
import { errorInterceptor } from './error-interceptor';
import { performanceInterceptor } from './performance-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([loggingInterceptor, headerInterceptor, errorInterceptor, performanceInterceptor])
    )
  ]
};
