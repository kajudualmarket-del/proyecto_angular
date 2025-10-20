# --- STAGE 1: BUILD (Compilación de Angular) ---
FROM node:20-alpine AS build 

WORKDIR /app

# Copia dependencias
COPY package.json package-lock.json ./
RUN npm install

# Copia código fuente
COPY . .

# Compila la aplicación Angular (Usa el script 'build' corregido)
# Esto genera los archivos en /app/dist/proyecto_angular/browser
RUN npm run build 

# --- STAGE 2: PRODUCTION (Servidor Nginx) ---
FROM nginx:alpine

# CRÍTICO: Copia la salida de la build a la carpeta que Nginx espera servir.
# RUTA ESTÁNDAR DE ANGULAR: /app/dist/<project-name>/browser
COPY --from=build /app/dist/proyecto_angular/browser /usr/share/nginx/html