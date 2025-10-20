# backend/Dockerfile - CORREGIDO
FROM python:3.11-slim

# CRÍTICO: Instalar curl para que el healthcheck de Docker Compose funcione.
# Sin esto, el comando 'curl' falla y el servicio backend se queda en 'unhealthy'.
RUN apt-get update && \
    apt-get install -y curl && \
    rm -rf /var/lib/apt/lists/*

# Establecer la carpeta de trabajo
WORKDIR /app

# Copiar el archivo de requerimientos e instalar dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar el resto del código (la carpeta app/ con tu código FastAPI)
COPY ./app /app/app 

# Comando para correr la aplicación con Uvicorn
# Ejecuta init_db.py (que tiene el retry) y luego inicia el servidor FastAPI
CMD ["/bin/bash", "-c", "PYTHONPATH=/app python /app/app/init_db.py && uvicorn app.main:app --host 0.0.0.0 --port 8000"]