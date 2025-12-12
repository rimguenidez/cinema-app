import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:3000/auth'; // ton backend Node.js

  constructor(private http: HttpClient) {}

  // Fonction pour l'inscription
  register(data: { username: string, password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // Fonction pour le login
  login(data: { username: string, password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }
}
