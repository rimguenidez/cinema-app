import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SeanceService, Seance } from '../seance.service';
import { FilmService, Film } from '../../films/film.service';

@Component({
  selector: 'app-seance-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seance-form.html',
  styleUrls: ['./seance-form.css']
})
export class SeanceForm implements OnInit {

  seance: Seance = {
    filmId: 1,
    date: '',
    time: '',
    room: '',
    seatsTotal: 1
  };

  films: Film[] = [];
  message: string = '';
  isEditMode: boolean = false;
  seanceId?: number;

  constructor(
    private seanceService: SeanceService,
    private filmService: FilmService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Charger les films pour le select
    this.filmService.getAll().subscribe(res => this.films = res);

    // Vérifier si édition
    this.seanceId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.seanceId) {
      this.isEditMode = true;
      this.seanceService.getById(this.seanceId).subscribe({
        next: (res) => this.seance = res,
        error: () => this.message = 'Séance introuvable'
      });
    }
  }

  submit(form: NgForm) {
    if (form.invalid) {
      this.message = 'Veuillez remplir correctement tous les champs';
      return;
    }

    if (this.isEditMode && this.seanceId) {
      this.seanceService.update(this.seanceId, this.seance).subscribe({
        next: () => {
          this.message = 'Séance mise à jour avec succès';
          this.router.navigate(['/seances']);
        },
        error: () => this.message = 'Erreur lors de la mise à jour'
      });
    } else {
      this.seanceService.create(this.seance).subscribe({
        next: () => {
          this.message = 'Séance ajoutée avec succès';
          this.router.navigate(['/seances']);
        },
        error: () => this.message = 'Erreur lors de l’ajout'
      });
    }
  }

  deleteSeance() {
    if (this.seanceId) {
      if (confirm('Voulez-vous vraiment supprimer cette séance ?')) {
        this.seanceService.delete(this.seanceId).subscribe({
          next: () => this.router.navigate(['/seances']),
          error: () => this.message = 'Erreur lors de la suppression'
        });
      }
    }
  }
}
