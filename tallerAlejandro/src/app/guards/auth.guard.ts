import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Guardia de ruta funcional
export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // El código de la guardia
  if (authService.isAuthenticated()) {
    console.log('AuthGuard: Acceso PERMITIDO a /posts');
    return true; 
  } else {
    console.log('AuthGuard: Acceso DENEGADO. Redirigiendo a /users.');
    // Usamos alert() temporalmente hasta que implementemos un modal UI.
    // Usamos window.alert() para asegurar que aparezca en el navegador
    window.alert('Acceso denegado: Por favor, inicie sesión primero (botón superior derecho).'); 
    
    router.navigate(['/users']); 
    return false; 
  }
};