import { Routes } from '@angular/router';

// Auth
import { Register } from './register/register';
import { Login } from './login/login';

// Films
import { FilmList } from './films/film-list/film-list';
import { FilmForm } from './films/film-form/film-form';
import { FilmDetails } from './films/film-details/film-details';

// Séances
import { SeanceList } from './seances/seance-list/seance-list';
import { SeanceForm } from './seances/seance-form/seance-form';
import { SeanceDetails } from './seances/seance-details/seance-details';

export const routes: Routes = [

  // 🔹 SÉANCES
  { path: 'seances', component: SeanceList },
  { path: 'seances/add', component: SeanceForm },
  { path: 'seances/edit/:id', component: SeanceForm },
  { path: 'seances/details/:id', component: SeanceDetails },

  // 🔹 FILMS
  { path: 'films', component: FilmList },
  { path: 'films/add', component: FilmForm },
  { path: 'films/edit/:id', component: FilmForm },
  { path: 'films/details/:id', component: FilmDetails },

  // 🔹 AUTH
  { path: 'register', component: Register },
  { path: 'login', component: Login },

  // 🔹 DEFAULT
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
