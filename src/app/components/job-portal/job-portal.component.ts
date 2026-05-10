import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-portal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-portal.component.html',
  styleUrls: ['./job-portal.component.css'],
})
export class JobPortalComponent {
  partners = [
    {
      name: 'Innovasi Digital Nusantara',
      logo: 'assets/jobs/logo1.jpg',
      jobs: 8,
    },
    { name: 'CodeCraft Solutions', logo: 'assets/jobs/logo2.png', jobs: 5 },
    { name: 'BCA Finance', logo: 'assets/jobs/logo3.png', jobs: 7 },
    { name: 'TechMech Engineering', logo: 'assets/jobs/logo4.png', jobs: 12 },
    { name: 'CivilTech Engineering', logo: 'assets/jobs/logo5.jpg', jobs: 9 },
  ];

  jobs = [
    {
      company: 'Innovasi Digital Nusantara',
      position: 'Frontend Developer',
      location: 'Jakarta',
      category: 'Teknologi Informasi & Komunikasi',
      desc: 'Membuat UI/UX website modern',
      logo: 'assets/jobs/logo1.jpg',
      posted: '2 hari yang lalu',
    },
    {
      company: 'CodeCraft Solutions',
      position: 'IT Support Specialist',
      location: 'Surabaya',
      category: 'Teknologi Informasi & Komunikasi',
      desc: 'Menangani troubleshooting dan pemeliharaan sistem IT',
      logo: 'assets/jobs/logo2.png',
      posted: '3 hari yang lalu',
    },
    {
      company: 'BCA Finance',
      position: 'Accounting Staff',
      location: 'Jakarta',
      category: 'Keuangan & Akuntansi',
      desc: 'Membuat laporan keuangan dan jurnal harian',
      logo: 'assets/jobs/logo3.png',
      posted: '2 hari yang lalu',
    },
    {
      company: 'TechMech Engineering',
      position: 'Mechanical Engineer',
      location: 'Bandung',
      category: 'Teknik Mesin',
      desc: 'Merancang dan mengembangkan sistem mesin industri',
      logo: 'assets/jobs/logo4.png',
      posted: '1 hari yang lalu',
    },
    {
      company: 'CivilTech Engineering',
      position: 'Site Engineer',
      location: 'Yogyakarta',
      category: 'Teknik Sipil',
      desc: 'Mengawasi pelaksanaan proyek konstruksi di lapangan',
      logo: 'assets/jobs/logo5.jpg',
      posted: '2 hari yang lalu',
    },
  ];
}
