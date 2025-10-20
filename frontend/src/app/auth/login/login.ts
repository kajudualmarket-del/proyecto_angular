// frontend/src/app/auth/login/login.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// CRÍTICO: Necesitas estas importaciones para Reactive Forms y HttpClient
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router'; // Asegúrate de tener RouterModule para routerLink

@Component({
  selector: 'app-login',
  standalone: true,
  // CRÍTICO: Debes importar ReactiveFormsModule y CommonModule
  imports: [CommonModule, ReactiveFormsModule, RouterModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  // CRÍTICO: Definir las propiedades usadas en login.html
  loginForm: FormGroup; 
  errorMessage: string = '';

  // Inyectar dependencias
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    // CRÍTICO: Inicializar el FormGroup en el constructor
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // CRÍTICO: Definir el método onSubmit
  onSubmit() {
    this.errorMessage = ''; 

    if (this.loginForm.invalid) {
      this.errorMessage = 'Por favor, introduce credenciales válidas.';
      return;
    }

    const credentials = this.loginForm.value;
    
    // Aquí va la llamada a la API de FastAPI
    const loginUrl = 'http://localhost:9000/api/auth/login'; 

    this.http.post<any>(loginUrl, credentials).subscribe({
      next: (response) => {
        const token = response.access_token; 
        localStorage.setItem('auth_token', token);
        this.router.navigate(['/admin/dashboard']); 
      },
      error: (error) => {
        console.error('Error de login:', error);
        this.errorMessage = error.error?.detail || 'Credenciales inválidas o error de conexión.';
      }
    });
  }
}