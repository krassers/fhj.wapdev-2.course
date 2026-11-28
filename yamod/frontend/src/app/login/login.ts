import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { UserService } from '../user-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  error = signal('');

  form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  login(): void {
    if (this.form.invalid) {
      return;
    }
    const { username, password } = this.form.getRawValue();
    this.userService.login(username, password).subscribe({
      next: (response) => {
        this.userService.storeToken(response.access);
        this.router.navigate(['/movies']);
      },
      error: (error: HttpErrorResponse) => this.error.set(this.message(error.status)),
    });
  }

  private message(status: number): string {
    switch (status) {
      case 401:
        return 'Wrong username or password.';
      case 403:
      case 429:
        return 'Too many login attempts. Wait and try again later.';
      default:
        return 'The login failed. Is Authlight running?';
    }
  }
}
