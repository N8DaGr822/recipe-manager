import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';
import { StorageService } from './storage';

const USERS_KEY = 'rm_users';
const SESSION_KEY = 'rm_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _currentUser = signal<User | null>(null);
  readonly currentUser = this._currentUser.asReadonly();

  constructor(private storage: StorageService) {
    const sessionId = this.storage.get<string>(SESSION_KEY);
    if (sessionId) {
      const users = this.getUsers();
      const user = users.find(u => u.id === sessionId) ?? null;
      this._currentUser.set(user);
    }
  }

  register(username: string, email: string, password: string): boolean {
    const users = this.getUsers();
    if (users.some(u => u.email === email)) return false;

    const user: User = {
      id: crypto.randomUUID(),
      username,
      email,
      passwordHash: btoa(password),
      createdAt: new Date().toISOString(),
    };
    this.storage.set(USERS_KEY, [...users, user]);
    this._currentUser.set(user);
    this.storage.set(SESSION_KEY, user.id);
    return true;
  }

  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.passwordHash === btoa(password));
    if (!user) return false;
    this._currentUser.set(user);
    this.storage.set(SESSION_KEY, user.id);
    return true;
  }

  logout(): void {
    this._currentUser.set(null);
    this.storage.remove(SESSION_KEY);
  }

  isLoggedIn(): boolean {
    return this._currentUser() !== null;
  }

  private getUsers(): User[] {
    return this.storage.get<User[]>(USERS_KEY) ?? [];
  }
}
