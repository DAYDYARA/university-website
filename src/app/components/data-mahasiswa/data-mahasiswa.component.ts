import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-mahasiswa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-mahasiswa.component.html'
})
export class DataMahasiswaComponent {

  students = [
    {
      nama: 'WILDAN',
      angkatan: '2024',
      prodi: 'AKUNTANSI'
    },
    {
      nama: 'DAYINTA',
      angkatan: '2023',
      prodi: 'TEKNOLOGI INFORMASI'
    },
    {
      nama: 'DANIEL',
      angkatan: '2025',
      prodi: 'TEKNIK SIPIL'
    },
    {
      nama: 'ARIS',
      angkatan: '2024',
      prodi: 'TEKNOLOGI REKAYASA OTOMOTIF'
    },
    {
      nama: 'NAMA',
      angkatan: '',
      prodi: ''
    },
    {
      nama: 'NAMA',
      angkatan: '',
      prodi: ''
    },
    {
      nama: 'NAMA',
      angkatan: '',
      prodi: ''
    },
    {
      nama: 'NAMA',
      angkatan: '',
      prodi: ''
    },
    {
      nama: 'NAMA',
      angkatan: '',
      prodi: ''
    }
  ];

}
