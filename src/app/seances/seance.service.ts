import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Seance {
  id?: number;
  filmId: number;        
  date: string;          
  time: string;          
  room: string;          
  seatsTotal: number;   
  seatsTaken?: number;  
}

@Injectable({
  providedIn: 'root'
})
export class SeanceService {

  private baseUrl = 'http://localhost:3000/seances';

  constructor(private http: HttpClient) {}

  // Récupérer toutes les séances
  getAll(): Observable<Seance[]> {
    return this.http.get<Seance[]>(this.baseUrl);
  }

  // Récupérer une séance par ID
  getById(id: number): Observable<Seance> {
    return this.http.get<Seance>(`${this.baseUrl}/${id}`);
  }

  // Ajouter une séance
  create(seance: Seance): Observable<Seance> {
    return this.http.post<Seance>(this.baseUrl, seance);
  }

  // Modifier une séance
  update(id: number, seance: Seance): Observable<Seance> {
    return this.http.put<Seance>(`${this.baseUrl}/${id}`, seance);
  }

  // Supprimer une séance
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // Récupérer les séances d’un film
  getByFilm(filmId: number): Observable<Seance[]> {
    return this.http.get<Seance[]>(`${this.baseUrl}?filmId=${filmId}`);
  }
}
