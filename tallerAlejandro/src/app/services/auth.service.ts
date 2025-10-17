import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Utilizamos localStorage para simular el estado de login persistente
  private readonly AUTH_KEY = 'isAuthenticated';

  constructor() { 
    // Inicializa el estado en el constructor si no existe
    if (localStorage.getItem(this.AUTH_KEY) === null) {
      localStorage.setItem(this.AUTH_KEY, 'false');
    }
  }

  // Comprueba si el usurio está autenticado
  isAuthenticated(): boolean {
    return localStorage.getItem(this.AUTH_KEY) === 'true';
  }

  // Simula el inicio de sesió
  login(): void {
    localStorage.setItem(this.AUTH_KEY, 'true');
    console.log('AuthService: Usuario ha iniciado sesión.');
  }

  // Simula el cierre de sesión
  logout(): void {
    localStorage.setItem(this.AUTH_KEY, 'false');
    console.log('AuthService: Usuario ha cerrado sesión.');
  }
}