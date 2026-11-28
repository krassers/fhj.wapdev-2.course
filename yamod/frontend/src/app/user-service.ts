import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';

const TOKEN_KEY = 'access_token';
const CONTENT_EDITORS = 'Content Editors';

export interface TokenResponse {
  access: string;
  refresh: string;
}

interface TokenPayload {
  username: string;
  groups: string[];
  exp: number;
}

function readPayload(token: string | null): TokenPayload | null {
  if (!token) {
    return null;
  }
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part));
  } catch {
    return null;
  }
}

@Service()
export class UserService {
  private readonly http = inject(HttpClient);

  private readonly token = signal(localStorage.getItem(TOKEN_KEY));
  private readonly payload = computed(() => {
    const payload = readPayload(this.token());
    return payload && payload.exp * 1000 > Date.now() ? payload : null;
  });

  readonly isLoggedIn = computed(() => this.payload() !== null);
  readonly username = computed(() => this.payload()?.username ?? '');
  readonly isContentEditor = computed(
    () => this.payload()?.groups.includes(CONTENT_EDITORS) ?? false,
  );

  login(username: string, password: string) {
    return this.http.post<TokenResponse>('/api/token/', { username, password });
  }

  storeToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this.token.set(token);
  }

  getToken(): string | null {
    return this.isLoggedIn() ? this.token() : null;
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
  }
}
