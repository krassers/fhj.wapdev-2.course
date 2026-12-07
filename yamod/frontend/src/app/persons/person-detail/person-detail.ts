import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie, Person } from '../../movie';
import { PersonService } from '../../person-service';

@Component({
  selector: 'app-person-detail',
  imports: [RouterLink],
  templateUrl: './person-detail.html',
  styleUrl: './person-detail.scss',
})
export class PersonDetail {
  private readonly personService = inject(PersonService);

  id = input.required<string>();

  person = signal<Person | null>(null);
  movies = signal<Movie[]>([]);
  error = signal('');

  filmography = computed(() => {
    const person = this.person();
    if (!person) {
      return [];
    }
    return this.movies().map((movie) => ({
      movie,
      role: movie.director.id === person.id ? 'Director' : 'Actor',
      parts: movie.description.split(person.name),
    }));
  });

  constructor() {
    effect((onCleanup) => {
      const id = Number(this.id());
      this.person.set(null);
      this.movies.set([]);
      const person = this.personService.getPerson(id).subscribe({
        next: (person) => {
          this.error.set('');
          this.person.set(person);
        },
        error: () => {
          this.person.set(null);
          this.error.set(`There is no person with id ${id}.`);
        },
      });
      const movies = this.personService.getMovies(id).subscribe((items) => this.movies.set(items));
      onCleanup(() => {
        person.unsubscribe();
        movies.unsubscribe();
      });
    });
  }
}
