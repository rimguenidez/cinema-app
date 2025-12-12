import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Film {
  id?: number;
  title: string;
  description: string;
  duration: number;
  category: string;
  poster?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private baseUrl = 'http://localhost:3000/films';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Film[]> {
    return this.http.get<Film[]>(this.baseUrl);
  }

  getById(id: number): Observable<Film> {
    return this.http.get<Film>(`${this.baseUrl}/${id}`);
  }

  create(film: Film): Observable<Film> {
    return this.http.post<Film>(this.baseUrl, film);
  }

  update(id: number, film: Film): Observable<Film> {
    return this.http.put<Film>(`${this.baseUrl}/${id}`, film);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}

