import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmService, Film } from '../film.service';

@Component({
  selector: 'app-film-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './film-details.html',
  styleUrls: ['./film-details.css']
})
export class FilmDetails implements OnInit {
  film?: Film;
  errorMessage: string = '';

  constructor(
    private filmService: FilmService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'ID du film manquant';
      return;
    }

    this.filmService.getById(id).subscribe({
      next: (res) => this.film = res,
      error: () => this.errorMessage = 'Film introuvable'
    });
  }

  goBack() {
    this.router.navigate(['/films']);
  }
}
