import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Dosen {
  nama: string;
  nip: string;
  prodi: string;
  email: string;
  foto: string;
}

@Component({
  selector: 'app-dosen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dosen.component.html',
  styleUrls: ['./dosen.component.css']
})
export class DosenComponent {

  title = 'DOSEN TEKNOLOGI INFORMASI';

  dosenList: Dosen[] = [
    {
      nama: 'Inggird Yanuar P.S.T, M.Tr.T',
      nip: '0000000',
      prodi: 'D3 Teknologi Informasi',
      email: 'inggrid@polinema.ac.id',
      foto: 'assets/dosen/user-female.jpg'
    },
    {
      nama: 'Gunawan Budiprasetyo, ST., MMT., Ph.D',
      nip: '0000000',
      prodi: 'D3 Teknologi Informasi',
      email: 'emattgunawan.budip@polinema.ac.id',
      foto: 'assets/dosen/user-male.jpg'
    },
    {
      nama: 'Alvionitha Sari, S.Kom., M.Tr.T',
      nip: '0000000',
      prodi: 'D3 Teknologi Informasi',
      email: 'alvionitha@polinema.ac.id',
      foto: 'assets/dosen/user-female.jpg'
    },
    {
      nama: 'Very Sugiarto, S.Pd., M.Kom',
      nip: '0000000',
      prodi: 'D3 Teknologi Informasi',
      email: 'very@polinema.ac.id',
      foto: 'assets/dosen/user-male.jpg'
    }
  ];

  goBack() {
    history.back();
  }
}
