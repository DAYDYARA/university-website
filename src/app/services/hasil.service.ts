import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HasilView {
  id_hasil: number;
  prodi: string;
  tahun: string;
  jalur: string;
  daftar: number;
  diterima: number;
  file: string;
}

@Injectable({ providedIn: 'root' })
export class HasilService {

  private api = 'http://localhost:8080/api/hasil-seleksi/view';

  constructor(private http: HttpClient) {}

  getAll(): Observable<HasilView[]> {
    return this.http.get<HasilView[]>(this.api);
  }
}
