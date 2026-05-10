import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HasilSeleksiService {

  private http = inject(HttpClient);
  private base = '/api/hasil-seleksi';

  list(): Observable<any[]> {
    return this.http.get<any[]>(this.base);
  }

  view(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/view`);
  }

  /**
   * SATU-SATUNYA ENDPOINT BACKEND
   * - ADD  : tanpa id
   * - EDIT : dengan id
   */
  save(data: FormData): Observable<any> {
    return this.http.post<any>(`${this.base}/upload`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }
}
