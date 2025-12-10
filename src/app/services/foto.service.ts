import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { FotoNoticia } from '../models/noticia.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FotoService {

  // allow optional apiUrlIP in environment without changing the environment typings
  private envAny: any = environment as any;
  private baseApi = this.envAny.apiUrlIP ? this.envAny.apiUrlIP : environment.apiUrl;
  private apiUrl = `${this.baseApi}/fotos`;
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  // Obtener todas las fotos
  obtenerFotos(): Observable<FotoNoticia[]> {
    return this.http.get<FotoNoticia[]>(`${this.apiUrl}`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Obtener fotos de una noticia
  obtenerFotosNoticia(idNoticia: number): Observable<FotoNoticia[]> {
    return this.http.get<FotoNoticia[]>(`${this.baseApi}/noticias/${idNoticia}/fotos`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Obtener una foto por ID
  obtenerFoto(id: number): Observable<FotoNoticia> {
    return this.http.get<FotoNoticia>(`${this.apiUrl}/${id}`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Crear una nueva foto
  crearFoto(foto: FotoNoticia): Observable<FotoNoticia> {
    return this.http.post<FotoNoticia>(`${this.apiUrl}`, foto, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Actualizar una foto
  actualizarFoto(id: number, foto: FotoNoticia): Observable<FotoNoticia> {
    return this.http.put<FotoNoticia>(`${this.apiUrl}/${id}`, foto, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Eliminar una foto
  eliminarFoto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.httpOptions)
      .pipe(catchError(err => throwError(() => err)));
  }

  // Cargar foto (multipart/form-data)
  cargarFoto(archivo: File, idNoticia: number): Observable<FotoNoticia> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    formData.append('id_noticia', idNoticia.toString());
    // No Content-Type header for FormData; browser handles boundary
    return this.http.post<FotoNoticia>(`${this.baseApi}/fotos/upload`, formData)
      .pipe(catchError(err => throwError(() => err)));
  }
}
