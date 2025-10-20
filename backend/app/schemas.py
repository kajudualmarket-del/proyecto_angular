# backend/app/schemas.py
from pydantic import BaseModel, EmailStr
from typing import Optional

# Base para creación y actualización (no incluye el ID)
class UserBase(BaseModel):
    username: str
    email: EmailStr
    is_active: Optional[bool] = True
    is_admin: Optional[bool] = False
    role: Optional[str] = 'user'

# Esquema para crear un nuevo usuario (requiere password)
class UserCreate(UserBase):
    password: str

# Esquema para actualizar un usuario (password es opcional)
class UserUpdate(UserBase):
    password: Optional[str] = None
    
# Esquema para la respuesta de la API (lo que ve el frontend)
class User(UserBase):
    id: int
    
    class Config:
        from_attributes = True

# Esquema para el token JWT
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
    role: Optional[str] = 'user'