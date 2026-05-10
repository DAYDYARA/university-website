import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jadwal-kuliah',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="hero-banner">
      <div class="overlay">
        <h1>JADWAL PERKULIAHAN</h1>
        <p>POLINEMA PSDKU LUMAJANG</p>
      </div>
    </header>

    <main class="content">
      <div class="section-title">
        <span>JADWAL PERKULIAHAN</span>
      </div>

      <table class="schedule-table">
        <thead>
          <tr>
            <th style="width: 50px;">NO</th>
            <th>PROGRAM STUDI</th>
            <th style="width: 100px;">JADWAL</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let course of courses">
            <td class="text-center">{{ course.no }}</td>
            <td>{{ course.name }}</td>
            <td class="text-center">
              <a href="javascript:void(0)" class="link-lihat">Lihat</a>
            </td>
          </tr>
        </tbody>
      </table>
    </main>
  `,
  styles: [`
    /* HERO BANNER */
    .hero-banner {
      background-image: linear-gradient(rgba(26, 54, 104, 0.7), rgba(26, 54, 104, 0.7)), 
                        url('assets/image/gedung A.jpg');
      background-size: cover;
      background-position: center;
      height: 350px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      text-align: center;
    }
    .hero-banner h1 { font-size: 3.5rem; margin: 0; font-weight: 900; text-transform: uppercase; }
    .hero-banner p { font-size: 1.8rem; margin-top: 5px; font-weight: 500; }

    /* LAYOUT CONTENT */
    .content { padding: 40px 10%; background: white; }

    /* EFEK LABEL MEMANCUNG & GARIS PUTIH */
    .section-title {
      background-color: #1a237e;
      color: white;
      /* Padding kanan diperbesar agar teks tidak terpotong saat memancung */
      padding: 12px 100px 12px 30px; 
      width: fit-content;
      margin-bottom: 30px;
      font-weight: bold;
      /* Sudut 60% membuat kotak memancung tajam */
      clip-path: polygon(0 0, 60% 0, 100% 100%, 0% 100%);
      border-left: 10px solid #3f51b5;
      text-transform: uppercase;
      min-width: 350px;
    }

    /* Garis Putih di Bawah Teks */
    .section-title span {
      text-decoration: underline;
      text-underline-offset: 6px;
      text-decoration-thickness: 2px;
      text-decoration-color: white;
      display: inline-block;
    }

    /* TABEL JADWAL */
    .schedule-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }
    .schedule-table th {
      background-color: #1a237e;
      color: white;
      padding: 15px;
      border: 1px solid #ddd;
      text-transform: uppercase;
    }
    .schedule-table td {
      padding: 12px 15px;
      border: 1px solid #ddd;
      color: #333;
    }
    .text-center { text-align: center; }
    .link-lihat {
      color: #1a237e;
      text-decoration: none;
      font-weight: bold;
    }
    .link-lihat:hover { text-decoration: underline; }
  `]
})
export class JadwalKuliahComponent {
  courses = [
    { no: 1, name: "D3 TEKNOLOGI INFORMASI" },
    { no: 2, name: "D3 AKUNTANSI" },
    { no: 3, name: "D3 SIPIL" },
    { no: 4, name: "D3 REKAYASA OTOMOTIF" }
  ];
}