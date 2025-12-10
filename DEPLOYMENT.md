# 📰 Diario Ciudadano - Plataforma de Noticias Ciudadanas

Una plataforma moderna de gestión y publicación de noticias ciudadanas construida con Angular, .NET/Node.js y SQL Server.

## ✨ Características Principales

### Frontend (Angular 18+)
- ✓ **Gestión de Noticias**: Crear, leer, actualizar y eliminar noticias
- ✓ **Gestión de Corresponsales**: CRUD completo con validaciones
- ✓ **Eliminación Lógica**: Desactivar/Reactivar registros sin perder datos
- ✓ **Validaciones**: Campos obligatorios y validación de tipos de datos
- ✓ **Reportes**: Generación de reportes con estadísticas
- ✓ **Diseño Responsivo**: UI moderna con gradientes y animaciones
- ✓ **Estado Reactivo**: Formularios reactivos con validaciones en tiempo real

### Backend
- RESTful API con operaciones CRUD completas
- Eliminación lógica (soft delete)
- Restauración de registros
- Validaciones de negocio

### Base de Datos
- SQL Server con 4 tablas relacionadas
- Constraints y restricciones implementadas
- Datos de ejemplo precargados

## 🚀 Inicio Rápido

### Requisitos Previos
- Docker y Docker Compose instalados
- Node.js 18+ (para desarrollo local)
- Angular CLI 18+

### Con Docker Compose (Recomendado)

```bash
# Clonar el repositorio
git clone <tu-repo>
cd diario-ciudadano

# Construir e iniciar los contenedores
docker-compose up -d

# La aplicación estará disponible en:
# Frontend: http://localhost
# Backend: http://localhost:8088
# Database: localhost:1433
```

### Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
ng serve

# La aplicación estará disponible en http://localhost:4200
```

## 📊 Funcionalidades Implementadas

### 1. Gestión de Corresponsales (👥)

#### Listar Corresponsales
- Visualización en tabla responsiva
- Filtros: Todos, Activos, Inactivos
- Estados visuales con badges

#### Crear Corresponsal
- Formulario modal con validaciones
- Campos requeridos:
  - Nombre (mínimo 3 caracteres)
  - Apellidos (mínimo 3 caracteres)
  - DNI/Pasaporte (8-15 dígitos)
  - País, Departamento, Provincia, Distrito, Localidad
- Validaciones en tiempo real

#### Actualizar Corresponsal
- Edición en modal
- Preserva datos existentes
- Validaciones completas

#### Eliminación Lógica
- Cambiar status a inactivo
- Mantiene datos en la base de datos
- Opción de reversión

#### Restauración Lógica
- Cambiar status a activo
- Recupera corresponsales inactivos

### 2. Gestión de Noticias (📰)

#### Crear Noticia
- Formulario con editor de contenido
- Adjuntar múltiples fotos
- Incluir URL de video (opcional)
- Seleccionar corresponsal autor

#### Listar Noticias
- Grid responsivo de noticias
- Vista previa de contenido
- Información del autor
- Badges de contenido multimedia

#### Actualizar/Eliminar
- Edición rápida
- Eliminación con confirmación

### 3. Reportes (📊)

- **Estadísticas Generales**:
  - Total de corresponsales
  - Corresponsales activos/inactivos
  - Distribución por departamento

- **Exportación**: Descarga en formato texto/PDF

## 📁 Estructura del Proyecto

```
diario-ciudadano/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── home/                    # Listado de noticias
│   │   │   ├── nueva-noticia/           # Crear noticia
│   │   │   └── corresponsales/          # Gestión de corresponsales
│   │   ├── services/
│   │   │   ├── noticia.service.ts       # CRUD noticias
│   │   │   ├── corresponsal.service.ts  # CRUD corresponsales
│   │   │   ├── ubigeo.service.ts        # UBIGEO
│   │   │   └── foto.service.ts          # Manejo de fotos
│   │   ├── models/
│   │   │   └── noticia.model.ts         # Interfaces
│   │   ├── components/
│   │   │   └── navbar/                  # Navegación
│   │   └── app.routes.ts                # Rutas
│   └── styles.scss                      # Estilos globales
├── docker-compose.yml                   # Orquestación de contenedores
├── Dockerfile                           # Imagen Docker del frontend
└── package.json                         # Dependencias
```

## 🔌 Endpoints API Esperados

### Corresponsales
```
GET    /api/corresponsales              # Obtener todos
GET    /api/corresponsales/activos      # Obtener activos
GET    /api/corresponsales/:id          # Obtener por ID
POST   /api/corresponsales              # Crear
PUT    /api/corresponsales/:id          # Actualizar
PATCH  /api/corresponsales/:id/status   # Cambiar estado
DELETE /api/corresponsales/:id          # Eliminar
```

### Noticias
```
GET    /api/noticias                    # Obtener todas
GET    /api/noticias/activas            # Obtener activas
GET    /api/noticias/:id                # Obtener por ID
POST   /api/noticias                    # Crear
PUT    /api/noticias/:id                # Actualizar
PATCH  /api/noticias/:id/status         # Cambiar estado
DELETE /api/noticias/:id                # Eliminar
```

## 🎨 Validaciones Implementadas

### Nivel Cliente (Angular)
- ✓ Campos obligatorios
- ✓ Longitud mínima/máxima
- ✓ Patrones regex (DNI, emails, URLs)
- ✓ Tipos de datos
- ✓ Validaciones personalizadas

### Mensajes de Error Claros
- Indicadores visuales en tiempo real
- Mensajes descriptivos
- Estados de carga y éxito

## 📈 Escalabilidad

El sistema está diseñado para:
- Soportar miles de corresponsales y noticias
- Caching inteligente
- Lazy loading de imágenes
- Paginación en listados grandes

## 🔒 Seguridad

- Validaciones en cliente y servidor
- Eliminación lógica para audit trail
- Conexiones HTTPS en producción
- Variables de entorno para configuración

## 📝 Notas de Desarrollo

### Para conectar con tu Backend

Actualiza la URL del API en los servicios:

```typescript
// src/app/services/corresponsal.service.ts
private apiUrl = 'http://tu-backend:puerto/api';
```

### Variables de Entorno

Crea un archivo `.env`:

```
API_URL=http://localhost:8088/api
ENVIRONMENT=development
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 👨‍💼 Soporte

Para soporte, envía un email a support@diariociudadano.local

---

**Versión**: 1.0.0  
**Última actualización**: Diciembre 2025
