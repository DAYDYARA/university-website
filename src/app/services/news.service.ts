/*
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  constructor() { }
}
*/

// ========================================
// NEWS SERVICE
// ========================================

// src/app/services/news.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { News } from '../models/news.model';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private newsSubject = new BehaviorSubject<News[]>(this.getAllNews());
  public news$ = this.newsSubject.asObservable();

  getNews(): Observable<News[]> {
    return this.news$;
  }

  getNewsById(id: number): News | undefined {
    return this.newsSubject.value.find(n => n.id === id);
  }

  private getAllNews(): News[] {
    return [
      {
        id: 1,
        title: 'Mahasiswa Polinema Raih Prestasi Membanggakan di Kompetisi Bangunan Gedung Indonesia XV Tahun 2024',
        date: '',
        category: 'Achievement',
        author: '',
        excerpt: 'Dari 115 tim peserta hanya 60 tim yang berhak lolos ke babak perlombaan. Tentu pencapaian tersebut menjadi kebanggaan tersendiri bagi Polinema PSDKU LumajangKarya mahasiswa Jurusan Teknik Mesin Program Studi (Prodi) Teknologi Rekayasa Polinema memiliki keunggulan dalam efisiensi bahan bakar serta desain yang futuristik dan aerodinamika',
        image: 'assets/image/Berita1.jpg',
        content: 'Full article content here...',
      },
      {
        id: 2,
        title: 'Mahasiswa Akuntansi Polinema Cetak Prestasi Gemilang Raih Gold Medal!',
        date: '2025-10-15',
        category: 'Research',
        author: 'Prof. James Chen',
        excerpt: 'Kabar gembira datang dari sivitas akademika Politeknik Negeri Malang (Polinema) Jurusan Akuntansi. Salah satu mahasiswa berbakatnya, Satria dari Program Studi D4 Keuangan , berhasil meraih medali emas dalam Tokyo International Choir Competition.',
        image: 'assets/image/Berita2.jpg',
        content: 'Full article content here...',
      },
      {
        id: 3,
        title: 'PSDKU Polinema Lumajang Gandeng Berbagai Instansi, Tingkatan Kompetensi Mahasiswa dan Dosen',
        date: '2025-10-12',
        category: 'Student Achievement',
        author: 'Media Relations',
        excerpt: 'Fourth-year mechanical engineering student develops revolutionary sustainable energy solution...',
        image: 'assets/image/Berita3.jpg',
        content: 'Full article content here...',
      },
      {
        id: 4,
        title: 'Partnership with Leading Tech Companies Announced',
        date: '2025-10-08',
        category: 'Partnership',
        author: 'Corporate Relations',
        excerpt: 'New collaboration will provide internship opportunities and cutting-edge research funding...',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600',
        content: 'Full article content here...',
      },
      {
        id: 5,
        title: 'Medical School Breakthrough in Cancer Research',
        date: '2025-10-05',
        category: 'Research',
        author: 'Dr. Emily Rodriguez',
        excerpt: 'Groundbreaking discovery in immunotherapy could revolutionize cancer treatment protocols...',
        image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=600',
        content: 'Full article content here...',
      },
      {
        id: 6,
        title: 'Campus Sustainability Initiative Achieves Carbon Neutrality',
        date: '2025-10-01',
        category: 'Sustainability',
        author: 'Environmental Office',
        excerpt: 'University becomes first in the region to achieve complete carbon neutrality ahead of schedule...',
        image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600',
        content: 'Full article content here...',
      }
    ];
  }
}