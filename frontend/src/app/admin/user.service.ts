// frontend/src/app/admin/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
// CORRECCIÓN: La clase DEBE llamarse UserService (no User o UserFormComponent)
export class UserService {
  // En Docker, el hostname para el backend es 'backend' (FastAPI).
  // Nginx se encarga de redirigir /api/users a http://backend:8000/api/users
  private apiUrl = '/api/users'; 

  constructor(private http: HttpClient) { } 

  getAllUsers(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }
  
  updateUser(id: number, user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }
  
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}