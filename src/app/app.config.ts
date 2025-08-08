import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {ApplicationConfig, ErrorHandler} from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { MessageService } from 'primeng/api';
import { routes } from './app.routes';
import { httpInterceptorProviders } from './shared/interceptors';
import {GlobalErrorHandler} from "@/shared/errors/global-error-handler";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(withInterceptors(httpInterceptorProviders)),
    MessageService,

    { provide: ErrorHandler, useClass: GlobalErrorHandler },
  ]
};
