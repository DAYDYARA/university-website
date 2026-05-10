import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pmb {
keterangan: any;
tahun: any;
jalur: any;
  idInfoPmb: number;
  judul: string;
  deskripsi: string;
  tanggal?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PmbService {

  private apiUrl = 'http://localhost:8080/api/info-pmb';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Pmb[]> {
    return this.http.get<Pmb[]>(this.apiUrl);
  }
}
