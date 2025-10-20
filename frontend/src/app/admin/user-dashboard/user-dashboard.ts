// frontend/src/app/admin/user-dashboard/user-dashboard.ts
import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common'; // Asegúrate de tener CommonModule si usas directivas básicas

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  // CRÍTICO: Añadir la URL de la plantilla HTML
  templateUrl: './user-dashboard.html', 
  styleUrl: './user-dashboard.css' 
})
export class UserDashboardComponent { 
  // ...
}