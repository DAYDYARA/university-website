import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prodi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prodi.component.html',
  styleUrls: ['./prodi.component.css'],
  // Styles dikosongkan agar tidak menimpa CSS eksternal yang sudah diperbaiki
  styles: [] 
})
export class ProdiComponent {
  // Data Program Studi sesuai dengan informasi kampus PSDKU Lumajang
  programs = [
    {
      title: 'Program Studi Teknologi Informasi',
      description: 'Mempersiapkan mahasiswa menjadi profesional di bidang teknologi, sistem informasi, dan pengembangan perangkat lunak.',
      competencies: [
        'Pengembang aplikasi (web, mobile, desktop)', 
        'Administrator jaringan dan sistem', 
        'Konsultan IT'
      ],
      career: 'Perusahaan teknologi, startup, instansi pemerintahan.'
    },
    {
      title: 'Program Studi Teknik Sipil',
      description: 'Berfokus pada perencanaan, pembangunan, dan pemeliharaan infrastruktur seperti gedung, jalan, dan jembatan.',
      competencies: [
        'Perancang proyek konstruksi', 
        'Pengawas lapangan', 
        'Estimator teknik'
      ],
      career: 'Perusahaan kontraktor, konsultan konstruksi, BUMN.'
    },
    {
      title: 'Program Studi Rekayasa Otomotif',
      description: 'Membekali mahasiswa dengan pengetahuan sistem kendaraan bermotor, teknologi mesin, serta inovasi otomotif modern.',
      competencies: [
        'Teknisi otomotif profesional', 
        'Perancang sistem kendaraan', 
        'Quality control engineer'
      ],
      career: 'Industri otomotif, bengkel resmi, pabrikan kendaraan.'
    },
    {
      title: 'Program Studi Akuntansi',
      description: 'Dirancang untuk menghasilkan tenaga ahli yang mampu mengelola laporan keuangan dan audit keuangan.',
      competencies: [
        'Akuntan perusahaan', 
        'Auditor dan konsultan keuangan', 
        'Staf administrasi keuangan'
      ],
      career: 'Kantor akuntan publik, perbankan, instansi pemerintah.'
    }
  ];
}