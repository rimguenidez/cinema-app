import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmService, Film } from '../film.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-film-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './film-list.html',
  styleUrls: ['./film-list.css']
})
export class FilmList implements OnInit {

  films: Film[] = [];
  searchTitle: string = '';
  categoryFilter: string = '';

  constructor(private filmService: FilmService) {}

  ngOnInit() {
    this.loadFilms();  // 🔥 Maintenant ça charge toujours automatiquement !
  }

  loadFilms() {
    this.filmService.getAll().subscribe(res => this.films = res);
  }

  deleteFilm(id?: number) {
    if (!id) return;
    this.filmService.delete(id).subscribe(() => this.loadFilms());
  }

  filteredFilms(): Film[] {
    return this.films.filter(f =>
      f.title.toLowerCase().includes(this.searchTitle.toLowerCase()) &&
      (this.categoryFilter ? f.category === this.categoryFilter : true)
    );
  }
}
