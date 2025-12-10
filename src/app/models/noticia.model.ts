/**
 * Interfaz para un Corresponsal (reportero/periodista)
 */
export interface Corresponsal {
  id?: number;
  name: string;
  surnames: string;
  id_doc: string;
  country: string;
  department: string;
  province: string;
  district: string;
  locality: string;
  status: boolean;
  register_day?: string;
}

/**
 * Interfaz para una Noticia
 */
export interface Noticia {
  id_noticia?: number;
  id_corresponsal: number;
  titulo: string;
  contenido: string;
  video_url?: string;
  fecha_publicacion?: string;
  status: boolean;
  corresponsal?: Corresponsal;
  fotos?: FotoNoticia[];
}

/**
 * Interfaz para una Foto asociada a una Noticia
 */
export interface FotoNoticia {
  id_foto?: number;
  id_noticia: number;
  ruta_foto: string;
}

/**
 * Interfaz para UBIGEO (Ubicación Geográfica)
 */
export interface Ubigeo {
  id?: number;
  codigo: string;
  departamento: string;
  provincia: string;
  distrito: string;
  status: boolean;
  register_day?: string;
}