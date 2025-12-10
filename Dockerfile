# Etapa 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar código fuente
COPY . .

# Compilar la aplicación Angular
RUN npm run build -- --configuration production

# Etapa 2: Runtime
FROM node:20-alpine

WORKDIR /app

# Instalar servidor HTTP simple
RUN npm install -g http-server

# Copiar archivos compilados
COPY --from=builder /app/dist/diario-ciudadano/browser /app/dist

# Exponer puerto
EXPOSE 4200

# Iniciar servidor
CMD ["http-server", "/app/dist", "-p", "4200", "--cors"]
