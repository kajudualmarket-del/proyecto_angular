// frontend/src/app/app.routes.ts

import { Routes } from '@angular/router';

// 1. IMPORTACIONES CORREGIDAS: Sin la extensión .ts
import { LayoutComponent } from './core/layout/layout'; 
import { UserDashboardComponent } from './admin/user-dashboard/user-dashboard'; 


// ====================================================================
// RUTAS DEL MÓDULO AUTH
// ====================================================================
const AUTH_ROUTES: Routes = [
  { 
    path: 'login', 
    // CORRECCIÓN: Eliminamos el .ts
    loadComponent: () => import('./auth/login/login').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    // CORRECCIÓN: Eliminamos el .ts
    loadComponent: () => import('./auth/register/register').then(m => m.RegisterComponent) 
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

// ====================================================================
// RUTAS DEL MÓDULO ADMIN
// ====================================================================
const ADMIN_ROUTES: Routes = [
  { path: 'dashboard', component: UserDashboardComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];


// ====================================================================
// RUTAS PRINCIPALES
// ====================================================================
export const routes: Routes = [
  // ... el resto de la configuración de rutas es correcto
  { path: 'auth', children: AUTH_ROUTES },

  {
    path: '',
    component: LayoutComponent, 
    children: [
      { path: 'admin', children: ADMIN_ROUTES },
      { path: '', redirectTo: 'admin', pathMatch: 'full' }
    ]
  },
  
  { path: '**', redirectTo: '/auth/login' } 
];