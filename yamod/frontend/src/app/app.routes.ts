import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { GenreForm } from './genre-form/genre-form';
import { GenreList } from './genre-list/genre-list';
import { Login } from './login/login';
import { MovieForm } from './movie-form/movie-form';
import { MovieList } from './movie-list/movie-list';
import { PersonDetail } from './persons/person-detail/person-detail';
import { PersonList } from './persons/person-list/person-list';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MovieList, canActivate: [authGuard] },
  { path: 'movies/new', component: MovieForm, canActivate: [authGuard] },
  { path: 'movies/:id/edit', component: MovieForm, canActivate: [authGuard] },
  { path: 'genres', component: GenreList, canActivate: [authGuard] },
  { path: 'genres/new', component: GenreForm, canActivate: [authGuard] },
  { path: 'persons', component: PersonList, canActivate: [authGuard] },
  { path: 'persons/:id', component: PersonDetail, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: '**', redirectTo: 'movies' },
];
