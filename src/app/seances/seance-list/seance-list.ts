import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SeanceService, Seance } from '../seance.service';
import { FilmService, Film } from '../../films/film.service';

@Component({
  selector: 'app-seance-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './seance-list.html',
  styleUrls: ['./seance-list.css']
})
export class SeanceList implements OnInit {

  seances: Seance[] = [];
  films: Film[] = [];

  searchFilm: string = '';
  searchDate: string = '';

  constructor(
    private seanceService: SeanceService,
    private filmService: FilmService
  ) {}

  ngOnInit() {
    this.loadSeances();
    this.loadFilms();
  }

  loadSeances() {
    this.seanceService.getAll().subscribe(res => this.seances = res);
  }

  loadFilms() {
    this.filmService.getAll().subscribe(res => this.films = res);
  }

  deleteSeance(id?: number) {
    if (!id) return;

    if (!confirm("Voulez-vous vraiment supprimer cette séance ?")) return;

    this.seanceService.delete(id).subscribe(() => this.loadSeances());
  }

  // Pour afficher nom du film dans la liste
  getFilmTitle(filmId: number | string | undefined): string {
    if (filmId === undefined || filmId === null) return 'Film inconnu';
    const idNum = Number(filmId);
    return this.films.find(f => f.id === idNum)?.title || "Film inconnu";
  }

  filteredSeances(): Seance[] {
    return this.seances.filter(s =>
      this.getFilmTitle(s.filmId).toLowerCase().includes(this.searchFilm.toLowerCase()) &&
      (this.searchDate ? s.date === this.searchDate : true)
    );
  }
}
