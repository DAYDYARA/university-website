// src/app/admin/services/auth.service.ts
import { Injectable, inject, PLATFORM_ID } from '@angular/core'; // Tambah PLATFORM_ID
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common'; // Tambah isPlatformBrowser

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID); // Inject platform ID
  private base = '/api/auth';

  login(data: { username: string; password: string }) {
    return this.http.post<any>(`${this.base}/login`, data);
  }

  saveUser(user: any) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  getUser() {
    if (isPlatformBrowser(this.platformId)) {
      return JSON.parse(localStorage.getItem('user') || 'null');
    }
    return null; // Return null jika di server
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user');
    }
  }

  isLogin(): boolean {
    return !!this.getUser();
  }
}