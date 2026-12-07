import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Movie, Person } from '../../movie';
import { PersonService } from '../../person-service';

@Component({
  selector: 'app-person-detail',
  standalone: false,
  templateUrl: './person-detail.html',
  styleUrl: './person-detail.scss',
})
export class PersonDetail {
  private readonly personService = inject(PersonService);
  private readonly sanitizer = inject(DomSanitizer);

  id = input.required<string>();

  person = signal<Person | null>(null);
  movies = signal<Movie[]>([]);

  filmography = computed(() => {
    const person = this.person();
    return this.movies().map((movie) => ({
      movie,
      role: movie.director.id === person?.id ? 'Director' : 'Actor',
      description: this.sanitizer.bypassSecurityTrustHtml(
        person
          ? movie.description.replaceAll(
              person.name,
              `<span style="background-color: #fff59d">${person.name}</span>`,
            )
          : movie.description,
      ),
    }));
  });

  constructor() {
    effect(() => {
      const id = Number(this.id());
      this.personService.getPerson(id).subscribe((person) => {
        this.person.set(person);
        this.personService.getMovies(person.id).subscribe((movies) => this.movies.set(movies));
      });
    });
  }
}
