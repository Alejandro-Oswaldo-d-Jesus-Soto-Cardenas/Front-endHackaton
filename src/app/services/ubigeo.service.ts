// src/app/services/ubigeo.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Ubigeo } from '../models/ubigeo.model';

@Injectable({ providedIn: 'root' })
export class UbigeoService {
  private api = (environment as any).apiUrlIP || environment.apiUrl;
  private url = `${this.api}/ubigeo`;

  constructor(private http: HttpClient) {}

  obtenerUbigeos(): Observable<Ubigeo[]> {
    return this.http.get<Ubigeo[]>(this.url);
  }
}