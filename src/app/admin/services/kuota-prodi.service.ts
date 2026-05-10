import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class KuotaProdiService {

  private http = inject(HttpClient);
  private base = '/api/kuota-prodi';

  list(): Observable<any[]> {
    return this.http.get<any[]>(this.base);
  }

  view(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/view`);
  }

  get(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  add(data: any): Observable<any> {
    return this.http.post<any>(this.base, data);
  }

  update(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }
}
