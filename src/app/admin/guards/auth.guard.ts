import { inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../services/auth.service';
; // Pastikan path ../ sesuai struktur folder Anda

export const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // Jika dijalankan di Server (SSR), kita izinkan dulu atau berikan nilai default
  // agar tidak memicu error localStorage di terminal
  if (!isPlatformBrowser(platformId)) {
    return true; 
  }

  if (!auth.isLogin()) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};