# backend/app/utils.py
from datetime import datetime, timedelta
from typing import Optional
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from starlette.config import Config

# Cargar variables de entorno (para el SECRET_KEY)
config = Config(".env") 

# Configuración JWT (lee del .env)
SECRET_KEY = config("SECRET_KEY", default="super-secreto-e-imposible-de-adivinar")
ALGORITHM = "HS256"

# Esquema de autenticación OAuth2
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/token")

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=30) # Token válido por 30 minutos
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def decode_access_token(token: str):
    """Decodifica un token JWT y devuelve el payload."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError as e:
        # Lanza una excepción si el token es inválido o expiró
        raise Exception("Token inválido o expirado") from e