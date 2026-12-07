import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { RouterModule, Routes } from '@angular/router';
import { PersonDetail } from './person-detail/person-detail';
import { PersonList } from './person-list/person-list';

const routes: Routes = [
  { path: '', component: PersonList },
  { path: ':id', component: PersonDetail },
];

@NgModule({
  declarations: [PersonList, PersonDetail],
  imports: [
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
  ],
})
export class PersonsModule {}
