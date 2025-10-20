// layout.ts (Añadir la lógica de logout)

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // Necesitas Router para navegar

@Component({
  selector: 'app-layout',
  standalone: true,
  // CRÍTICO: Necesitas RouterModule para los enlaces routerLink
  imports: [CommonModule, RouterModule], 
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class LayoutComponent {

  constructor(private router: Router) {}

  // Lógica de cerrar sesión (elimina el token y redirige)
  logout() {
    localStorage.removeItem('auth_token');
    this.router.navigate(['/auth/login']);
  }
}