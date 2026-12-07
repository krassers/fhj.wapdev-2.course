import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { debounceTime, filter, switchMap } from 'rxjs';
import { Person } from '../../movie';
import { PersonService } from '../../person-service';
import { UserService } from '../../user-service';

@Component({
  selector: 'app-person-list',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
  ],
  templateUrl: './person-list.html',
  styleUrl: './person-list.scss',
})
export class PersonList {
  private readonly personService = inject(PersonService);
  protected readonly userService = inject(UserService);

  columns = ['name', 'actions'];

  search = new FormControl('', { nonNullable: true });
  persons = signal<Person[]>([]);
  error = signal('');

  constructor() {
    this.search.valueChanges
      .pipe(
        filter((name) => name.length >= 2),
        debounceTime(300),
        switchMap((name) => this.personService.searchPersons(name)),
      )
      .subscribe((persons) => this.persons.set(persons));
  }

  remove(person: Person): void {
    if (!confirm(`Delete "${person.name}"?`)) {
      return;
    }
    this.personService.deletePerson(person.id).subscribe({
      next: () => this.persons.update((persons) => persons.filter((p) => p.id !== person.id)),
      error: () => this.error.set(`"${person.name}" could not be deleted.`),
    });
  }
}
