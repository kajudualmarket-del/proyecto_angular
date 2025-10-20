// frontend/src/app/auth/register/register.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// CRÍTICO: Estas importaciones son NECESARIAS para [formGroup], formControlName, etc.
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

// Validador personalizado para confirmar contraseñas
export const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  // Retorna { mismatch: true } si no coinciden, o null si coinciden
  return password && confirmPassword && password.value !== confirmPassword.value ? { mismatch: true } : null;
};


@Component({
  selector: 'app-register',
  standalone: true,
  // CRÍTICO: Debes importar ReactiveFormsModule y HttpClientModule (o si usas provideHttpClient en app.config.ts, solo ReactiveFormsModule)
  imports: [CommonModule, ReactiveFormsModule, RouterModule, HttpClientModule], 
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  // CRÍTICO: Estas variables DEBEN estar declaradas en la clase
  registerForm: FormGroup;
  message: string = ''; // Usado para mensajes de éxito o error (soluciona error TS2339)
  isSuccess: boolean = false; // Soluciona error TS2339

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    // CRÍTICO: Aquí se define el formulario
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { 
      validators: passwordMatchValidator // Aplica el validador a nivel de FormGroup
    });
  }

  // CRÍTICO: Este método DEBE existir (soluciona el error en (ngSubmit))
  onSubmit() {
    this.message = '';
    this.isSuccess = false;

    if (this.registerForm.invalid) {
      this.message = 'Por favor, corrige los errores del formulario.';
      this.isSuccess = false;
      return;
    }

    const userData = {
      email: this.registerForm.value.email,
      password: this.registerForm.value.password,
    };
    
    // NOTA: Esta URL depende de la implementación del backend de FastAPI
    const registerUrl = 'http://localhost:9000/api/auth/register'; 

    this.http.post<any>(registerUrl, userData).subscribe({
      next: (response) => {
        this.message = '¡Registro exitoso! Ya puedes iniciar sesión.';
        this.isSuccess = true;
        
        setTimeout(() => {
          this.router.navigate(['/auth/login']); 
        }, 3000); 
      },
      error: (error) => {
        console.error('Error de registro:', error);
        this.message = error.error?.detail || 'Error al registrar usuario. Intenta con otro correo.';
        this.isSuccess = false;
      }
    });
  }
}