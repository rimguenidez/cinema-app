import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SeanceService, Seance } from '../seance.service';
import { FilmService, Film } from '../../films/film.service';

@Component({
  selector: 'app-seance-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seance-details.html',
  styleUrls: ['./seance-details.css']
})
export class SeanceDetails implements OnInit {
  seance?: Seance;
  film?: Film;  // Pour afficher le nom du film
  errorMessage: string = '';

  constructor(
    private seanceService: SeanceService,
    private filmService: FilmService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'ID de la séance manquant';
      return;
    }

    // Charger la séance
    this.seanceService.getById(id).subscribe({
      next: (res) => {
        this.seance = res;

        // Charger le film associé (coerce id au cas où c'est une string)
        const filmIdNum = Number(res.filmId);
        this.filmService.getById(filmIdNum).subscribe({
          next: f => this.film = f,
          error: () => { /* ignore */ }
        });
      },
      error: (err) => this.errorMessage = err?.error?.message || 'Séance introuvable'
    });
  }

  goBack() {
    this.router.navigate(['/seances']);
  }
}
