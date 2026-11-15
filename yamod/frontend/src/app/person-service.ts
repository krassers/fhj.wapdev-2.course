import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Person } from './movie';

@Service()
export class PersonService {
  private readonly http = inject(HttpClient);

  searchPersons(name: string) {
    return this.http.get<Person[]>('/api/persons/', { params: { search: name } });
  }
}
