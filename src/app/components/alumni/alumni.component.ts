import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-alumni',
  templateUrl: './alumni.component.html',
  styleUrls: ['./alumni.component.css'],
  imports: [CommonModule, FormsModule]
})
export class AlumniComponent {

  filterProdi: string = '';
  filterAngkatan: string = '';

  prodiList = [
    'Informatika',
    'Teknik Sipil',
    'Teknik Mesin',
    'Akuntansi'
  ];

  angkatanList = [2020, 2021, 2022, 2023];

  alumni = [
    { nama: 'Andi Pratama', prodi: 'Informatika', angkatan: 2021, foto: 'assets/alumni/user-male.jpg' },
    { nama: 'Budi Santoso', prodi: 'Teknik Sipil', angkatan: 2020, foto: 'assets/alumni/user-male.jpg' },
    { nama: 'Sari Lestari', prodi: 'Informatika', angkatan: 2022, foto: 'assets/alumni/user-female.jpg' },
    { nama: 'Rina Putri', prodi: 'Akuntansi', angkatan: 2021, foto: 'assets/alumni/user-female.jpg' }
  ];

  get filteredAlumni() {
    return this.alumni.filter(a =>
      (!this.filterProdi || a.prodi === this.filterProdi) &&
      (!this.filterAngkatan || a.angkatan === +this.filterAngkatan)
    );
  }
}
