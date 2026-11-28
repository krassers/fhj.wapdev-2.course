import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

const TOKEN_KEY = 'access_token';

export interface TokenResponse {
  access: string;
  refresh: string;
}

@Service()
export class UserService {
  private readonly http = inject(HttpClient);

  login(username: string, password: string) {
    return this.http.post<TokenResponse>('/api/token/', { username, password });
  }

  storeToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
  }
}
