// src/app/services/corresponsal.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CorresponsalService {
  private api = (environment as any).apiUrlIP || environment.apiUrl;
  private url = `${this.api}/corresponsales`;
  private headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  constructor(private http: HttpClient) {}

  obtenerCorresponsales(): Observable<any> {
    return this.http.get(this.url);
  }

  crearCorresponsal(data: any): Observable<any> {
    return this.http.post(this.url, data, { headers: this.headers });
  }

  actualizarCorresponsal(id: number, data: any): Observable<any> {
    return this.http.put(`${this.url}/${id}`, data, { headers: this.headers });
  }

  activarCorresponsal(id: number): Observable<any> {
    return this.http.patch(`${this.url}/${id}/activar`, {}, { headers: this.headers });
  }

  desactivarCorresponsal(id: number): Observable<any> {
    return this.http.patch(`${this.url}/${id}/desactivar`, {}, { headers: this.headers });
  }
}