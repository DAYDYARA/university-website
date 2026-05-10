import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Prodi {
nama_prodi: any;
  idProdi: number;
  namaProdi: string;
  jenjang: string;
}

@Injectable({ providedIn: 'root' })
export class ProdiService {

  private api = 'http://localhost:8080/api/prodi';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Prodi[]> {
    return this.http.get<Prodi[]>(this.api);
  }
}
