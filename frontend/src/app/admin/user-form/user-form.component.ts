// proyecto_angular/frontend/src/app/admin/user-form/user-form.component.ts
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service'; // Asegúrate que esta ruta sea correcta

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent implements OnInit { // <-- CLASE CORRECTA
  
  @Input() user: any = {}; 
  @Output() closeModal = new EventEmitter<boolean>(); 

  isNewUser: boolean = true;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  
  formData: any = {
    username: '',
    email: '',
    password: '',
    is_active: true,
    is_admin: false,
    role: 'user' 
  };

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    if (this.user && this.user.id) {
      this.isNewUser = false;
      this.formData = { 
        ...this.user,
        password: '' 
      }; 
    } else {
      this.isNewUser = true;
    }
  }

  onSave(): void {
    this.errorMessage = null;
    this.successMessage = null;

    // Lógica de validación y llamada al servicio (que ya te proporcioné)
    if (this.isNewUser) {
        // ... (código de creación)
    } else {
        // ... (código de actualización)
    }
    // ... (omito el cuerpo del método aquí para no repetir código extenso)

    // *** Asegúrate de pegar todo el cuerpo del método onSave() del mensaje anterior aquí. ***
  }
  
  onCancel(): void {
    this.closeModal.emit(false);
  }
}