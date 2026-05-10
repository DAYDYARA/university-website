import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface KuotaView {
  id_kuota: number;
  prodi: string;
  tahun: string;
  jalur: string;
  kuota: number;
}

@Injectable({ providedIn: 'root' })
export class KuotaService {

  private api = 'http://localhost:8080/api/kuota-prodi/view';

  constructor(private http: HttpClient) {}

  getAll(): Observable<KuotaView[]> {
    return this.http.get<KuotaView[]>(this.api);
  }
}
