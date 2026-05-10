import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),

    // WAJIB untuk Angular + proxy backend
    provideHttpClient(
      withFetch()       // gunakan fetch API agar lebih cepat (opsional tapi disarankan)
      // withoutFetch() jika ingin pakai XHR
    )
  ]
};
