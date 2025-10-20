# backend/app/db.py - CORREGIDO
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from starlette.config import Config # Mantenemos Config pero sin buscar archivo

# Usamos la clase Config sin especificar un archivo. 
# Esto hará que automáticamente lea de las variables de entorno del sistema (pasadas por docker-compose).
config = Config() 

# Cargar variables de conexión a la DB
# CRÍTICO: Leer directamente del entorno. DB_HOST se define en docker-compose
DB_HOST = config("DB_HOST") 
DB_USER = config("DB_USER")
DB_PASSWORD = config("DB_PASSWORD")
DB_NAME = config("DB_NAME")

# Formato de URL de conexión para MySQL (usando PyMySQL)
SQLALCHEMY_DATABASE_URL = (
    f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}/{DB_NAME}"
)

# ... (el resto del archivo es igual)
engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    # ... (cuerpo de la función igual)
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()