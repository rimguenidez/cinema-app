import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { FilmService, Film } from '../film.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-film-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './film-form.html',
  styleUrls: ['./film-form.css']
})
export class FilmForm implements OnInit {
  film: Film = {
    title: '',
    description: '',
    duration: 0,
    category: '',
    poster: ''
  };
  message: string = '';
  isEditMode: boolean = false;
  filmId?: number;

  constructor(
    private filmService: FilmService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Vérifie si on est en mode édition
    this.filmId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.filmId) {
      this.isEditMode = true;
      this.filmService.getById(this.filmId).subscribe({
        next: (res) => this.film = res,
        error: () => this.message = 'Film introuvable'
      });
    }
  }

  submit(form: NgForm) {
    if (form.invalid) {
      this.message = 'Veuillez remplir correctement tous les champs';
      return;
    }

    if (this.isEditMode && this.filmId) {
      this.filmService.update(this.filmId, this.film).subscribe({
        next: () => {
          this.message = 'Film mis à jour avec succès';
          this.router.navigate(['/films']);
        },
        error: () => this.message = 'Erreur lors de la mise à jour'
      });
    } else {
      this.filmService.create(this.film).subscribe({
        next: () => {
          this.message = 'Film ajouté avec succès';
          this.router.navigate(['/films']);
        },
        error: () => this.message = 'Erreur lors de l’ajout'
      });
    }
  }

  deleteFilm() {
    if (this.filmId) {
      if (confirm('Voulez-vous vraiment supprimer ce film ?')) {
        this.filmService.delete(this.filmId).subscribe({
          next: () => this.router.navigate(['/films']),
          error: () => this.message = 'Erreur lors de la suppression'
        });
      }
    }
  }
}
