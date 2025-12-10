-- ============================================================
-- SCRIPT DE BASE DE DATOS - DIARIO CIUDADANO
-- SQL Server 2022
-- ============================================================

USE master
GO

-- Eliminar base de datos si existe
DROP DATABASE IF EXISTS diario_ciudadano;
GO

-- Crear base de datos
CREATE DATABASE diario_ciudadano;
GO

USE diario_ciudadano;
GO

-- ============================================================
-- TABLA: corresponsal
-- Almacena información de periodistas/reporteros
-- ============================================================
CREATE TABLE corresponsal (
	id INT IDENTITY(1,1) PRIMARY KEY,
	name VARCHAR(200) NOT NULL,
	surnames VARCHAR(150) NOT NULL,
	id_doc VARCHAR(30) NOT NULL UNIQUE,
	country VARCHAR(100) NOT NULL,
	department VARCHAR(100) NOT NULL,
	province VARCHAR(100) NOT NULL,
	district VARCHAR(100) NOT NULL,
	locality VARCHAR(150) NOT NULL,
	status BIT NOT NULL DEFAULT 1,
	register_day DATETIME NOT NULL DEFAULT GETDATE(),
	
	CONSTRAINT chk_status_corresponsal CHECK (status IN (0,1))
);
GO

-- ============================================================
-- TABLA: ubigeo
-- UBIGEO - Ubicación Geográfica del Perú
-- ============================================================
CREATE TABLE ubigeo (
	id INT IDENTITY(1,1) PRIMARY KEY,
	codigo CHAR(6) NOT NULL UNIQUE,
	departamento VARCHAR(100) NOT NULL,
	provincia VARCHAR(100) NOT NULL,
	distrito VARCHAR(150) NOT NULL,
	status BIT NOT NULL DEFAULT 1,
	register_day DATETIME NOT NULL DEFAULT GETDATE(),
	
	CONSTRAINT chk_status_ubigeo CHECK (status IN (0, 1))
);
GO

-- ============================================================
-- TABLA: noticia
-- Almacena las noticias publicadas
-- ============================================================
CREATE TABLE noticia (
	id_noticia INT IDENTITY(1,1) PRIMARY KEY,
	id_corresponsal INT NOT NULL,
	titulo VARCHAR(300) NOT NULL,
	contenido VARCHAR(MAX) NOT NULL,
	video_url VARCHAR(500),
	fecha_publicacion DATETIME NOT NULL DEFAULT GETDATE(),
	status BIT NOT NULL DEFAULT 1,
	
	CONSTRAINT fk_noticia_corresponsal
		FOREIGN KEY (id_corresponsal)
		REFERENCES corresponsal(id)
		ON DELETE CASCADE,
	
	CONSTRAINT chk_status_noticia CHECK (status IN (0, 1))
);
GO

-- ============================================================
-- TABLA: foto_noticia
-- Almacena las fotos asociadas a una noticia
-- ============================================================
CREATE TABLE foto_noticia (
	id_foto INT IDENTITY(1,1) PRIMARY KEY,
	id_noticia INT NOT NULL,
	ruta_foto VARCHAR(500) NOT NULL,
	fecha_subida DATETIME NOT NULL DEFAULT GETDATE(),
	
	CONSTRAINT fk_foto_noticia
		FOREIGN KEY (id_noticia)
		REFERENCES noticia(id_noticia)
		ON DELETE CASCADE
);
GO

-- ============================================================
-- ÍNDICES PARA OPTIMIZACIÓN
-- ============================================================
CREATE INDEX idx_noticia_corresponsal ON noticia(id_corresponsal);
CREATE INDEX idx_noticia_fecha ON noticia(fecha_publicacion DESC);
CREATE INDEX idx_noticia_status ON noticia(status);
CREATE INDEX idx_foto_noticia ON foto_noticia(id_noticia);
CREATE INDEX idx_corresponsal_status ON corresponsal(status);
GO

-- ============================================================
-- DATOS DE EJEMPLO - CORRESPONSALES
-- ============================================================
INSERT INTO corresponsal(name, surnames, id_doc, country, department, province, district, locality, status) VALUES
('Pedro', 'Soto Lara', '73144231', 'Perú', 'Lima', 'Cañete', 'San Vicente de Cañete', 'Jr. Grau', 1),
('Juana', 'Quispe Mamani', '73166542', 'Perú', 'Lima', 'Cañete', 'San Vicente de Cañete', 'Jr. Bolognesi', 1),
('Pablo', 'Huaco Ramirez', '73299876', 'Perú', 'Lima', 'Cañete', 'San Vicente de Cañete', 'Av. Benavides', 1),
('Lukas', 'Cárdenas Gonzales', '76155692', 'Perú', 'Lima', 'Cañete', 'San Vicente de Cañete', 'Mercadillo', 1);
GO

-- ============================================================
-- DATOS DE EJEMPLO - UBIGEO (PROVINCIA DE CAÑETE)
-- ============================================================
INSERT INTO ubigeo(codigo, departamento, provincia, distrito, status) VALUES
('150501', 'Lima', 'Cañete', 'San Vicente de Cañete', 1),
('150502', 'Lima', 'Cañete', 'Asia', 1),
('150503', 'Lima', 'Cañete', 'Calango', 1),
('150504', 'Lima', 'Cañete', 'Cerro Azul', 1),
('150505', 'Lima', 'Cañete', 'Chilca', 1),
('150506', 'Lima', 'Cañete', 'Coayllo', 1),
('150507', 'Lima', 'Cañete', 'Imperial', 1),
('150508', 'Lima', 'Cañete', 'Lunahuaná', 1),
('150509', 'Lima', 'Cañete', 'Mala', 1),
('150510', 'Lima', 'Cañete', 'Nuevo Imperial', 1),
('150511', 'Lima', 'Cañete', 'Pacarán', 1),
('150512', 'Lima', 'Cañete', 'Quilmaná', 1),
('150513', 'Lima', 'Cañete', 'San Antonio', 1),
('150514', 'Lima', 'Cañete', 'San Luis', 1),
('150515', 'Lima', 'Cañete', 'Santa Cruz de Flores', 1),
('150516', 'Lima', 'Cañete', 'Zúñiga', 1);
GO

-- ============================================================
-- DATOS DE EJEMPLO - NOTICIAS
-- ============================================================
INSERT INTO noticia(id_corresponsal, titulo, contenido, video_url, status) VALUES
(1, 'Ataque Cibernetico a Municipalidad de Cañete', 
'Ataque cibernetico en la Provincia de Cañete. La seguridad cibernetica debe ser el dia a dia de los Ingenieros de Sistemas. Se han implementado nuevas medidas de protección en los sistemas municipales.', 
'https://www.youtube.com/watch?v=o7DpYs3o38o', 1);
GO

-- ============================================================
-- VISTAS ÚTILES (OPCIONAL)
-- ============================================================

-- Vista: Noticias con información de autor
CREATE VIEW vw_noticias_con_autor AS
SELECT 
	n.id_noticia,
	n.titulo,
	n.contenido,
	n.video_url,
	n.fecha_publicacion,
	n.status,
	c.id,
	c.name,
	c.surnames,
	c.district,
	c.province,
	(SELECT COUNT(*) FROM foto_noticia WHERE id_noticia = n.id_noticia) AS cantidad_fotos
FROM noticia n
INNER JOIN corresponsal c ON n.id_corresponsal = c.id;
GO

-- Vista: Corresponsales activos
CREATE VIEW vw_corresponsales_activos AS
SELECT * FROM corresponsal WHERE status = 1;
GO

-- ============================================================
-- STORED PROCEDURES ÚTILES (OPCIONAL)
-- ============================================================

-- Procedure: Obtener noticias activas
CREATE PROCEDURE sp_obtener_noticias_activas
	@PageNumber INT = 1,
	@PageSize INT = 10
AS
BEGIN
	SET NOCOUNT ON;
	
	DECLARE @Offset INT = (@PageNumber - 1) * @PageSize;
	
	SELECT 
		n.id_noticia,
		n.titulo,
		n.contenido,
		n.video_url,
		n.fecha_publicacion,
		c.name,
		c.surnames
	FROM noticia n
	INNER JOIN corresponsal c ON n.id_corresponsal = c.id
	WHERE n.status = 1
	ORDER BY n.fecha_publicacion DESC
	OFFSET @Offset ROWS
	FETCH NEXT @PageSize ROWS ONLY;
END;
GO

-- Procedure: Cambiar estado de corresponsal
CREATE PROCEDURE sp_cambiar_estado_corresponsal
	@id INT,
	@status BIT
AS
BEGIN
	SET NOCOUNT ON;
	
	UPDATE corresponsal
	SET status = @status
	WHERE id = @id;
	
	SELECT @@ROWCOUNT AS rows_affected;
END;
GO

-- ============================================================
-- QUERIES ÚTILES PARA TESTING
-- ============================================================

-- Obtener todas las noticias con autor
-- SELECT * FROM vw_noticias_con_autor;

-- Obtener corresponsales activos
-- SELECT * FROM vw_corresponsales_activos;

-- Contar noticias por corresponsal
-- SELECT c.name, COUNT(n.id_noticia) AS cantidad_noticias
-- FROM corresponsal c
-- LEFT JOIN noticia n ON c.id = n.id_corresponsal
-- WHERE c.status = 1
-- GROUP BY c.id, c.name
-- ORDER BY cantidad_noticias DESC;

-- Obtener distribución de noticias por mes
-- SELECT 
-- 	YEAR(fecha_publicacion) AS año,
-- 	MONTH(fecha_publicacion) AS mes,
-- 	COUNT(*) AS cantidad
-- FROM noticia
-- WHERE status = 1
-- GROUP BY YEAR(fecha_publicacion), MONTH(fecha_publicacion)
-- ORDER BY año DESC, mes DESC;

-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================

PRINT '✓ Base de datos diario_ciudadano creada exitosamente';
PRINT '✓ Tablas creadas: corresponsal, ubigeo, noticia, foto_noticia';
PRINT '✓ Datos de ejemplo insertados';
PRINT '✓ Listo para usar con la aplicación Angular';
