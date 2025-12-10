# 📰 DIARIO CIUDADANO - Documentación Técnica

## Estructura de Base de Datos

Tu aplicación está diseñada para funcionar con la siguiente estructura SQL:

### Tablas Principales

#### 1. **corresponsal**
Almacena información de los reporteros/periodistas
- `id` (INT): ID único
- `name, surnames`: Nombre y apellido
- `id_doc` (UNIQUE): Documento de identidad
- `country, department, province, district, locality`: Ubicación
- `status` (BIT): Estado activo (1) o inactivo (0)
- `register_day` (DATETIME): Fecha de registro

#### 2. **noticia**
Almacena las noticias publicadas
- `id_noticia` (INT): ID único
- `id_corresponsal` (FK): Referencia al corresponsal
- `titulo`: Título de la noticia
- `contenido`: Cuerpo del artículo
- `video_url`: Enlace a video (opcional)
- `fecha_publicacion`: Cuándo se publicó
- `status`: Activa (1) o inactiva (0)

#### 3. **foto_noticia**
Fotos asociadas a cada noticia
- `id_foto` (INT): ID único
- `id_noticia` (FK): Referencia a la noticia
- `ruta_foto`: URL de la imagen

#### 4. **ubigeo**
Ubicaciones geográficas predefinidas
- `id` (INT): ID único
- `codigo` (CHAR(6)): Código UBIGEO oficial
- `departamento, provincia, distrito`: Localización
- `status`: Estado
- `register_day`: Fecha de registro

---

## Estructura del Proyecto Angular

```
src/app/
├── models/
│   └── noticia.model.ts          # Interfaces: Noticia, Corresponsal, FotoNoticia, Ubigeo
├── services/
│   ├── noticia.service.ts        # CRUD para noticias
│   ├── corresponsal.service.ts   # CRUD para corresponsales
│   ├── ubigeo.service.ts         # CRUD para ubicaciones
│   └── foto.service.ts           # Manejo de fotos
├── pages/
│   ├── home/
│   │   ├── home.component.ts     # Listado de noticias
│   │   └── home.component.html   # Vista con grid de noticias
│   └── nueva-noticia/
│       ├── nueva-noticia.component.ts    # Formulario reactivo para crear noticias
│       └── nueva-noticia.component.html  # Formulario con validaciones
└── app.routes.ts                 # Rutas de la aplicación
```

---

## Servicios Disponibles

### 1. **NoticiaService** (`noticia.service.ts`)
```typescript
obtenerNoticias()                    // Todas las noticias
obtenerNoticiasActivas()            // Solo noticias activas
obtenerNoticia(id)                  // Una noticia específica
crearNoticia(noticia)               // Crear nueva noticia
actualizarNoticia(id, noticia)      // Actualizar existente
cambiarEstadoNoticia(id, status)    // Activar/Desactivar
eliminarNoticia(id)                 // Eliminar
agregarFoto(idNoticia, foto)        // Agregar foto a noticia
eliminarFoto(idFoto)                // Eliminar foto
```

### 2. **CorresponsalService** (`corresponsal.service.ts`)
```typescript
obtenerCorresponsales()              // Todos los corresponsales
obtenerCorresponsalesActivos()      // Solo activos
obtenerCorresponsal(id)              // Uno específico
crearCorresponsal(corresponsal)      // Crear
actualizarCorresponsal(id, corresponsal)  // Actualizar
cambiarEstadoCorresponsal(id, status)    // Cambiar estado
eliminarCorresponsal(id)             // Eliminar
```

### 3. **UbigeoService** (`ubigeo.service.ts`)
```typescript
obtenerUbigeos()                     // Todos
obtenerUbigeosActivos()              // Solo activos
obtenerPorDepartamento(dept)         // Por región
obtenerPorProvincia(prov)            // Por provincia
crearUbigeo(ubigeo)                  // Crear
actualizarUbigeo(id, ubigeo)        // Actualizar
```

### 4. **FotoService** (`foto.service.ts`)
```typescript
obtenerFotosNoticia(idNoticia)      // Fotos de una noticia
cargarFoto(archivo, idNoticia)      // Subir archivo
eliminarFoto(id)                     // Borrar foto
```

---

## Componentes Frontend

### **HomeComponent**
- **Ruta**: `/`
- **Funcionalidad**: 
  - Muestra todas las noticias en un grid responsivo
  - Carga automática de datos desde el backend
  - Permite eliminar noticias
  - Enlace para crear nuevas noticias
- **Métodos**:
  - `cargarNoticias()`: Obtiene noticias activas
  - `eliminarNoticia(id)`: Elimina una noticia con confirmación

### **NuevaNoticiaComponent**
- **Ruta**: `/nueva-noticia`
- **Funcionalidad**:
  - Formulario reactivo para crear noticias
  - Selección de corresponsal
  - Carga de fotos con vista previa
  - Validaciones en tiempo real
  - Campo opcional para video
- **Métodos**:
  - `cargarCorresponsales()`: Obtiene corresponsales activos
  - `enviarNoticia()`: Crea la noticia en el backend
  - `onFileChange()`: Maneja selección de fotos
  - `eliminarFoto()`: Remueve fotos del preview

---

## Configuración del Backend

### URL Base
Todos los servicios apuntan a:
```
http://localhost:8088/api
```

### Endpoints Esperados

#### Noticias
```
GET    /api/noticias                 # Obtener todas
GET    /api/noticias/activas         # Solo activas
GET    /api/noticias/{id}            # Una específica
POST   /api/noticias                 # Crear
PUT    /api/noticias/{id}            # Actualizar
PATCH  /api/noticias/{id}/status     # Cambiar estado
DELETE /api/noticias/{id}            # Eliminar
```

#### Corresponsales
```
GET    /api/corresponsales           # Todas
GET    /api/corresponsales/activos   # Solo activos
GET    /api/corresponsales/{id}      # Una
POST   /api/corresponsales           # Crear
PUT    /api/corresponsales/{id}      # Actualizar
DELETE /api/corresponsales/{id}      # Eliminar
```

#### Ubicaciones
```
GET    /api/ubigeos                  # Todas
GET    /api/ubigeos/activos          # Solo activas
GET    /api/ubigeos/departamento/{dept}  # Por departamento
GET    /api/ubigeos/provincia/{prov}     # Por provincia
```

---

## Modelos de Datos (TypeScript)

```typescript
// Corresponsal
interface Corresponsal {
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

// Noticia
interface Noticia {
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

// Foto Noticia
interface FotoNoticia {
  id_foto?: number;
  id_noticia: number;
  ruta_foto: string;
}

// Ubicación Geográfica
interface Ubigeo {
  id?: number;
  codigo: string;
  departamento: string;
  provincia: string;
  distrito: string;
  status: boolean;
  register_day?: string;
}
```

---

## Instalación y Ejecución

### Instalación de Dependencias
```bash
npm install
```

### Ejecutar Servidor de Desarrollo
```bash
ng serve
```
Acceso: `http://localhost:4200`

### Compilar para Producción
```bash
ng build --configuration production
```

---

## Características Principales

✅ **Gestión de Noticias**
- Crear, leer, actualizar, eliminar
- Asociar con corresponsales
- Incluir videos y fotos
- Control de estado (publicado/borrador)

✅ **Gestión de Corresponsales**
- Base de datos de reporteros
- Información de contacto y ubicación
- Estado activo/inactivo

✅ **Galería de Fotos**
- Múltiples fotos por noticia
- Vista previa al cargar
- Eliminar fotos individual

✅ **Ubicaciones Geográficas**
- UBIGEO oficial de Perú
- Organización por departamento, provincia, distrito
- Útil para filtros y búsquedas

✅ **Interfaz Responsiva**
- Diseño mobile-first
- Grid adaptable (1, 2, 3 columnas)
- Gradientes y animaciones suaves
- Bootstrap 5 integrado

---

## Notas Importantes

1. **CORS**: Si tu backend está en otro dominio, configura CORS adecuadamente
2. **Autenticación**: Considera agregar tokens JWT si es necesario
3. **Validación**: El frontend valida, pero también valida en el backend
4. **Estados**: Las noticias pueden estar activas (1) o inactivas (0)
5. **Fotos**: Se espera URLs públicas de las fotos

---

## Próximas Mejoras Sugeridas

- Agregar paginación al listado de noticias
- Implementar búsqueda y filtros
- Agregar autenticación de usuarios
- Crear página de detalle para cada noticia
- Implementar comentarios en noticias
- Agregar categorías de noticias
- Sistema de calificación (likes/favoritos)

---

**Última actualización**: Diciembre 8, 2025
**Framework**: Angular 17+
**Base de Datos**: SQL Server
