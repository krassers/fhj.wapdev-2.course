import { formatDate } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { debounceTime, filter, Observable, switchMap } from 'rxjs';
import { Genre } from '../genre';
import { GenreService } from '../genre-service';
import { Movie, MovieInput, Person } from '../movie';
import { MovieService } from '../movie-service';
import { PersonService } from '../person-service';

export function notBlank(control: AbstractControl<string>): ValidationErrors | null {
  return control.value && !control.value.trim() ? { blank: true } : null;
}

export function personSelected(control: AbstractControl): ValidationErrors | null {
  return typeof control.value === 'string' && control.value ? { notSelected: true } : null;
}

@Component({
  selector: 'app-movie-form',
  imports: [
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatChipsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './movie-form.html',
  styleUrl: './movie-form.scss',
})
export class MovieForm implements OnInit {
  private readonly movieService = inject(MovieService);
  private readonly genreService = inject(GenreService);
  private readonly personService = inject(PersonService);
  private readonly router = inject(Router);

  id = input<string>();

  error = signal('');
  genres = signal<Genre[]>([]);
  directorOptions = signal<Person[]>([]);
  actorOptions = signal<Person[]>([]);

  form = new FormGroup({
    rank: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, notBlank] }),
    description: new FormControl('', { nonNullable: true }),
    released: new FormControl<Date | string | null>(null, Validators.required),
    run_time: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(300),
    ]),
    rating: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(10),
    ]),
    genres: new FormControl<number[]>([], { nonNullable: true, validators: Validators.required }),
    director: new FormControl<Person | string | null>(null, [Validators.required, personSelected]),
    actors: new FormControl<Person[]>([], { nonNullable: true, validators: Validators.required }),
  });

  actorSearch = new FormControl('', { nonNullable: true });

  constructor() {
    this.genreService.getGenres().subscribe({
      next: (genres) => this.genres.set(genres),
      error: () => this.error.set('The genres could not be loaded.'),
    });
    this.search(this.form.controls.director).subscribe((persons) =>
      this.directorOptions.set(persons),
    );
    this.search(this.actorSearch).subscribe((persons) => this.actorOptions.set(persons));
  }

  ngOnInit(): void {
    const id = this.id();
    if (id) {
      this.movieService.getMovie(Number(id)).subscribe({
        next: (movie) => this.fill(movie),
        error: () => this.error.set(`There is no movie with id ${id}.`),
      });
    }
  }

  personName(person: Person | null): string {
    return person?.name ?? '';
  }

  addActor(actor: Person): void {
    const actors = this.form.controls.actors.value;
    if (!actors.some((a) => a.id === actor.id)) {
      this.form.controls.actors.setValue([...actors, actor]);
    }
  }

  removeActor(actor: Person): void {
    const actors = this.form.controls.actors.value;
    this.form.controls.actors.setValue(actors.filter((a) => a.id !== actor.id));
  }

  save(): void {
    if (this.form.invalid) {
      return;
    }
    const id = this.id();
    const value = this.form.getRawValue();
    const movie: MovieInput = {
      ...value,
      released: value.released ? formatDate(value.released, 'yyyy-MM-dd', 'en-US') : '',
      director: (value.director as Person).id,
      actors: value.actors.map((actor) => actor.id),
    };
    const request = id
      ? this.movieService.updateMovie(Number(id), movie)
      : this.movieService.createMovie(movie);

    request.subscribe({
      next: () => this.router.navigate(['/movies']),
      error: () => this.error.set('The movie could not be saved. Check the fields and try again.'),
    });
  }

  private search(control: AbstractControl<unknown>): Observable<Person[]> {
    return control.valueChanges.pipe(
      filter((value): value is string => typeof value === 'string' && value.length >= 2),
      debounceTime(300),
      switchMap((name) => this.personService.searchPersons(name)),
    );
  }

  private fill(movie: Movie): void {
    this.form.patchValue({
      ...movie,
      genres: movie.genres.map((genre) => genre.id),
    });
  }
}
