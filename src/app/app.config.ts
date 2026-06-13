import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// Single-page sem rotas: o Router fica fora do bundle de propósito.
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners()],
};
