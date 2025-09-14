import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { importProvidersFrom } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideServerRendering } from '@angular/platform-server';

export const appConfig = {
  providers: [
    provideHttpClient(withFetch()), // Required for SSR
    provideRouter(routes),
    provideAnimations(), // Enables animations for Angular Material
    provideServerRendering(), // Enable SSR
    importProvidersFrom(
      MatTableModule, // Remove duplicate
      MatCardModule,
      MatListModule,
      MatChipsModule // Keep this for global availability
    )
  ]
};