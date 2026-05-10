import { Component } from '@angular/core';

@Component({
  selector: 'app-kurikulum',
  templateUrl: './kurikulum.component.html',
  styleUrls: ['./kurikulum.component.css']
})
export class KurikulumComponent {
  isModalOpen = false;

  constructor() {}

  openImage(): void {
    this.isModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeImage(): void {
    this.isModalOpen = false;
    document.body.style.overflow = 'auto';
  }

  // FUNGSI DOWNLOAD (TAMBAHAN)
  downloadFile(): void {
    const link = document.createElement('a');
    link.href = 'assets/image/Klender.png'; // Arahkan ke file yang ingin didownload
    link.download = 'Kurikulum_Polinema_Lumajang.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}