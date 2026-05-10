import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SaranaFasilitasDetailService {

  fasilitasList = [
    {
      slug: 'gedungA',
      nama: 'Gedung A',
      gambar: 'assets/image/gedungAdetail.png',
      judul1: 'GEDUNG A',
      judul2: 'POLINEMA PSDKU LUMAJANG',
      galeri: [
        'assets/image/detailgedungA2.png',
        'assets/image/detailgedungA.png'
      ],
      deskripsi: `
Gedung A merupakan salah 
satu gedung utama yang 
digunakan untuk kegiatan 
perkuliahan.
Gedung ini sering dipakai 
oleh Program Studi 
Akuntasi, dan Teknologi Informasi
untuk kegiatan 
belajar mengajar,
praktikum dasar, serta
berbagai aktivitas 
akademik lainnya.

Fasilitas:
1. Ruang kelas
2. Ruang dosen
3. Perpustakaan
4. Kamar mandi
5. Proyektor
6. AC
7. Printer
8. Wifi.
      `
    },

    {
      slug: 'gedungB',
      nama: 'Gedung B',
      gambar: 'assets/image/gedungB.png',
      judul1: 'GEDUNG B',
      judul2: 'POLINEMA PSDKU LUMAJANG',
      galeri: [
        'assets/image/detailgedungB.png',
        'assets/image/detailgedungB2.png'
      ],

      deskripsi: `
Gedung B merupakan salah 
satu gedung perkuliahan 
yang digunakan oleh 
beberapa program studi 
berbeda. 
Gedung ini paling sering 
digunakan oleh Jurusan 
Teknologi Informasi, 
namun juga menjadi lokasi 
kegiatan akademik untuk 
Akuntansi dan Teknik 
Rekayasa Otomotif.

Fasilitas:
1. Ruang dosen
2. Ruang administrasi
3. Mushola
4. Lab A,B,C,Besar
5. Kamar mandi
6. Proyektor
7. Wifi
8. Komputer
      `
    },

    {
      slug: 'bengkelTRO',
      nama: 'Bengkel TRO',
      gambar: 'assets/image/bengkelTRO.png',
      judul1: 'BENGKEL TRO',
      judul2: 'POLINEMA PSDKU LUMAJANG',
      galeri: [
        'assets/image/detailtro.png',
        'assets/image/detailtro2.png'
      ],

      deskripsi: `
Bengkel TRO merupakan 
tempat yang secara khusus 
digunakan untuk 
mendukung kegiatan 
pembelajaran Program 
Studi Teknik Rekayasa 
Otomotif (TRO). Gedung ini 
dilengkapi dengan berbagai 
fasilitas praktik dan 
peralatan pendukung yang 
dibutuhkan dalam proses 
pembelajaran vokasi di 
bidang otomotif.

Fasilitas:
1. Ruang kelas
2. Kamar mandi
3. Wifi
4. Peralatan praktikum
      `
    },

    {
      slug: 'gedungC',
      nama: 'Gedung C',
      gambar: 'assets/image/GEDUNGC.jpeg',
      judul1: 'GEDUNG C',
      judul2: 'POLINEMA PSDKU LUMAJANG',
      galeri: [
        'assets/image/detailgedungc.png',
        'assets/image/detailgedungc2.png'
      ],

      deskripsi: `
Gedung C saat ini masih 
dalam tahap pembangunan 
dan menjadi salah satu 
proyek pengembangan 
penting di lingkungan 
Polinema PSDKU Lumajang. 
Meskipun belum 
sepenuhnya selesai, gedung 
ini dirancang untuk menjadi 
pusat kegiatan akademik 
dan praktikum bagi 
Program Studi Teknik Sipil.

Fasilitas:
1. Proyektor
2. AC
3. Papan tulis
4. WC
5. Ruang kelas
      `
    },

    {
      slug: 'kantin',
      nama: 'Kantin',
      gambar: 'assets/image/kantindetail.png',
      judul1: 'KANTIN',
      judul2: 'POLINEMA PSDKU LUMAJANG',
      galeri: [
        'assets/image/detailkantin.png',
        'assets/image/detailkantin2.png'
      ],
      deskripsi: `
Kantin menjadi salah satu 
pusat aktivitas sosial di 
kampus, selain sebagai 
tempat untuk memenuhi 
kebutuhan makanan dan 
minuman. Di kantin, 
mahasiswa, dosen, dan staf 
dapat beristirahat sejenak 
antara jadwal kuliah atau 
pekerjaan, sekaligus 
menjalin interaksi sosial.

Fasilitas:
1. Meja dan Kursi
2. Layanan makanan dan minuman
3. Tempat cuci tangan

      `
    },

    {
      slug: 'parkir',
      nama: 'Area Parkir',
      gambar: 'assets/image/parkirandetail.png',
      judul1: 'AREA PARKIR',
      judul2: 'POLINEMA PSDKU LUMAJANG',
      galeri: [
        'assets/image/detailparkiran.png',
        'assets/image/detailparkiran2.png'
      ],

      deskripsi: `
Parkiran merupakan salah 
satu fasilitas penting dalam 
kehidupan kampus. Selain 
menjadi tempat untuk 
menaruh kendaraan, 
parkiran juga 
mencerminkan keteraturan 
dan kenyamanan 
lingkungan kampus. 
Kehadiran parkiran yang 
memadai memudahkan 
mahasiswa, dosen, dan staf 
untuk mengakses berbagai 
aktivitas perkuliahan tanpa 
harus khawatir tentang 
keamanan atau 
ketersediaan tempat 
kendaraan.
      `
    }
  ];

  constructor() {}

  getFasilitas(slug: string | null) {
    return this.fasilitasList.find(item => item.slug === slug);
  }
}
