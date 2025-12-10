// src/app/services/noticia.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Noticia, FotoNoticia } from '../models/noticia.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NoticiaService {

  private envAny: any = environment as any;
  private baseApi = this.envAny.apiUrlIP ? this.envAny.apiUrlIP : environment.apiUrl;
  private apiUrl = `${this.baseApi}/noticias`;
  private httpOptions = { 
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }) 
  };

  constructor(private http: HttpClient) {}

  // Obtener todas las noticias (admin)
  obtenerNoticias(page: number = 0, size: number = 10): Observable<any> {
    const params = new HttpParams().set('page', String(page)).set('size', String(size));
    return this.http.get<any>(`${this.apiUrl}`, { params })
      .pipe(catchError(err => throwError(() => err)));
  }

  // Obtener noticias públicas
  obtenerNoticiasPublicadas(page: number = 0, size: number = 10): Observable<any> {
    const params = new HttpParams().set('page', String(page)).set('size', String(size));
    return this.http.get<any>(`${this.apiUrl}/publicadas`, { params })
      .pipe(catchError(err => throwError(() => err)));
  }

  // Obtener una noticia por ID
  obtenerNoticia(id: number): Observable<Noticia> {
    return this.http.get<Noticia>(`${this.apiUrl}/${id}`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // CREAR NOTICIA → CAMBIO CLAVE: any en lugar de Noticia
  crearNoticia(noticia: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, noticia, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Actualizar noticia
  actualizarNoticia(id: number, noticia: Noticia): Observable<Noticia> {
    return this.http.put<Noticia>(`${this.apiUrl}/${id}`, noticia, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Desactivar noticia
  desactivarNoticia(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/desactivar`, {}, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Activar noticia
  activarNoticia(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/activar`, {}, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Eliminar noticia
  eliminarNoticia(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Agregar foto (si tienes endpoint separado)
  agregarFoto(idNoticia: number, foto: FotoNoticia): Observable<FotoNoticia> {
    return this.http.post<FotoNoticia>(`${this.apiUrl}/${idNoticia}/fotos`, foto, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Eliminar foto
  eliminarFoto(idFoto: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApi}/fotos/${idFoto}`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }
}