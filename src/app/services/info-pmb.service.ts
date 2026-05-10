import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InfoPmb {
  idInfoPmb: number;
  thn_ajaran: string;
  jalur_masuk: string;
  persyaratan?: string;
  langkah_daftar?: string;
}

@Injectable({ providedIn: 'root' })
export class InfoPmbService {

  private apiUrl = 'http://localhost:8080/api/info-pmb';

  constructor(private http: HttpClient) {}

  list(): Observable<InfoPmb[]> {
    return this.http.get<InfoPmb[]>(this.apiUrl);
  }

  get(id: number): Observable<InfoPmb> {
    return this.http.get<InfoPmb>(`${this.apiUrl}/${id}`);
  }

  add(data: InfoPmb): Observable<InfoPmb> {
    return this.http.post<InfoPmb>(this.apiUrl, data);
  }

  update(id: number, data: InfoPmb): Observable<InfoPmb> {
    return this.http.put<InfoPmb>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
