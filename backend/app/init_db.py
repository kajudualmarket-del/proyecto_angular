# backend/app/init_db.py - CORREGIDO
import time
from sqlalchemy.orm import Session
from sqlalchemy.exc import OperationalError
from app.db import Base, engine # Importa la base y el motor de conexión

# Importa todos los modelos (tablas) que deben ser creados
from app.models import User 

MAX_RETRIES = 15
RETRY_DELAY = 2  # Segundos

def wait_for_db() -> None:
    """Espera a que la conexión a la base de datos sea posible antes de crear las tablas."""
    for i in range(MAX_RETRIES):
        try:
            print(f"Intento {i+1}/{MAX_RETRIES}: Intentando conectar y crear tablas...")
            # Intenta crear las tablas. Si la conexión falla, lanza OperationalError.
            Base.metadata.create_all(bind=engine)
            print("Conexión exitosa y tablas creadas (si no existían).")
            return # Salir del bucle si es exitoso
        except OperationalError:
            print(f"ERROR: Conexión rechazada. Reintentando en {RETRY_DELAY} segundos...")
            time.sleep(RETRY_DELAY)
        except Exception as e:
            # Manejar cualquier otro error que no sea solo de conexión (para depuración)
            print(f"ERROR inesperado durante la inicialización de la BD: {e}")
            time.sleep(RETRY_DELAY)
            
    print("FATAL: Fallo al conectar con la base de datos después de varios reintentos.")
    exit(1)

if __name__ == '__main__':
    # Esta parte se ejecuta como el primer comando del contenedor Backend.
    wait_for_db()