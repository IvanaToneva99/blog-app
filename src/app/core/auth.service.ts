import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'one-more-chapter-auth';

type StoredAuth = { email: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _email = signal<string | null>(this.readEmail());

  readonly userEmail = computed(() => this._email());
  readonly isLoggedIn = computed(() => this._email() !== null);

  login(email: string): void {
    const data: StoredAuth = { email };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    this._email.set(email);
  }

  logout(): void {
    sessionStorage.removeItem(STORAGE_KEY);
    this._email.set(null);
  }

  private readEmail(): string | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw) as StoredAuth;
      return typeof parsed?.email === 'string' ? parsed.email : null;
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
  }
}
