import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
// 1. Importación de la Guardia de Ruta
import { AuthGuard } from './guards/auth.guard'; 


const routes: Routes = [
  // Redirección inicial
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  
  // 2. Lazy Loading para la sección de USUARIOS - RUTA CORREGIDA
  // Apunta a la subcarpeta generada por el CLI: users/users
  {
    path: 'users',
    loadComponent: () => import('./users/users/users.component').then(m => m.UsersComponent)
  },

  // 3. Lazy Loading para la sección de POSTS - RUTA CORREGIDA
  // Apunta a la subcarpeta generada por el CLI: posts/posts
  {
    path: 'posts',
    loadComponent: () => import('./posts/posts/posts.component').then(m => m.PostsComponent),
    canActivate: [AuthGuard] // APLICACIÓN DE LA GUARDIA
  },

  // Ruta 404 (Redirige a la página principal)
  { path: '**', redirectTo: 'users' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(), // Habilita el servicio HttpClient
    provideRouter(routes) // Registra las rutas
  ]
};