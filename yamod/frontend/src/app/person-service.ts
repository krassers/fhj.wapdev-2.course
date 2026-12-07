import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Movie, Person } from './movie';

@Service()
export class PersonService {
  private readonly http = inject(HttpClient);

  searchPersons(name: string) {
    return this.http.get<Person[]>('/api/persons/', { params: { search: name } });
  }

  getPerson(id: number) {
    return this.http.get<Person>(`/api/persons/${id}/`);
  }

  getMovies(id: number) {
    return this.http.get<Movie[]>(`/api/persons/${id}/movies/`);
  }

  deletePerson(id: number) {
    return this.http.delete<void>(`/api/persons/${id}/`);
  }
}
