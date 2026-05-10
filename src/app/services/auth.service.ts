// auth.service.ts

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly KEY = 'ADMIN_LOGIN';

  // ================= LOGIN =================
  login(username: string, password: string): boolean {
    // SEMENTARA (admin hardcode)
    if (username === 'admin' && password === 'admin') {
      localStorage.setItem(this.KEY, 'true');
      return true;
    }
    return false;
  }

  // ================= LOGOUT =================
  logout(): void {
    localStorage.removeItem(this.KEY);
  }

  // ================= AUTH CHECK =================
  isLogin(): boolean {
    return localStorage.getItem(this.KEY) === 'true';
  }
}