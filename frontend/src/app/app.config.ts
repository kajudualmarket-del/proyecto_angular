// frontend/src/app/app.config.ts

import { ApplicationConfig, importProvidersFrom } from '@angular/core'; // CRÍTICO: Añadir importProvidersFrom
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
// CRÍTICO: Importar el módulo directamente para la configuración
import { ReactiveFormsModule } from '@angular/forms'; 


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    provideHttpClient(), 
    // Usar importProvidersFrom para importar el módulo de formularios
    importProvidersFrom(ReactiveFormsModule) 
  ]
};