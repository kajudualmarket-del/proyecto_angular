# backend/app/main.py
from datetime import timedelta
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, status, APIRouter
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from . import crud, models, schemas, utils
from .db import SessionLocal, engine, get_db

# Crear tablas en la base de datos (solo si no existen)
models.Base.metadata.create_all(bind=engine)

# Configuración de seguridad
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Crear la aplicación y un router para la API
app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- Funciones de Dependencia de Seguridad ---

def get_current_user(token: Annotated[str, Depends(utils.oauth2_scheme)], db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="No se pudo validar las credenciales",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        # Decodifica el token para obtener el 'sub' (username/email) y 'role'
        payload = utils.decode_access_token(token)
        username: str = payload.get("sub")
        role: str = payload.get("role")
        if username is None:
            raise credentials_exception
        token_data = schemas.TokenData(username=username, role=role)
    except Exception:
        raise credentials_exception
        
    user = crud.get_user_by_email(db, email=token_data.username) # Buscamos por email
    if user is None:
        raise credentials_exception
    return user

def get_current_active_admin(current_user: Annotated[models.User, Depends(get_current_user)]):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="No tiene permisos de administrador")
    return current_user

# --- ENDPOINTS PÚBLICOS (Login y Registro) ---

# Endpoint para obtener el Token JWT (Login)
@api_router.post("/token", response_model=schemas.Token)
def login_for_access_token(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()], 
    db: Session = Depends(get_db)
):
    # En OAuth2PasswordRequestForm, el campo 'username' se mapea a nuestro 'email'
    user = crud.get_user_by_email(db, email=form_data.username) 
    
    if not user or not crud.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email o contraseña incorrecta",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Crear el token JWT con el rol del usuario
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = utils.create_access_token(
        data={"sub": user.email, "role": user.role}, 
        expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

# Endpoint para el Registro de Usuarios
@api_router.post("/register", response_model=schemas.User)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user_email = crud.get_user_by_email(db, email=user.email)
    db_user_username = crud.get_user_by_username(db, username=user.username)
    
    if db_user_email or db_user_username:
        raise HTTPException(status_code=400, detail="El email o nombre de usuario ya está registrado")
    
    return crud.create_user(db=db, user=user)

# --- ENDPOINTS PROTEGIDOS (CRUD de Administrador) ---

# LISTAR TODOS los usuarios
@api_router.get("/users", response_model=list[schemas.User])
def read_users(
    current_admin: Annotated[models.User, Depends(get_current_active_admin)], # Requiere Admin
    db: Session = Depends(get_db)
):
    return crud.get_users(db)

# CREAR nuevo usuario desde el panel de admin
@api_router.post("/users", response_model=schemas.User, status_code=status.HTTP_201_CREATED)
def create_user_by_admin(
    user: schemas.UserCreate, 
    current_admin: Annotated[models.User, Depends(get_current_active_admin)], # Requiere Admin
    db: Session = Depends(get_db)
):
    # Verificación para evitar duplicados
    db_user_email = crud.get_user_by_email(db, email=user.email)
    db_user_username = crud.get_user_by_username(db, username=user.username)
    if db_user_email or db_user_username:
        raise HTTPException(status_code=400, detail="El email o nombre de usuario ya está registrado")
        
    return crud.create_user(db=db, user=user)

# ACTUALIZAR un usuario
@api_router.patch("/users/{user_id}", response_model=schemas.User)
def update_user_by_admin(
    user_id: int, 
    user_update: schemas.UserUpdate,
    current_admin: Annotated[models.User, Depends(get_current_active_admin)], # Requiere Admin
    db: Session = Depends(get_db)
):
    db_user = crud.update_user(db, user_id, user_update)
    if db_user is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return db_user

# ELIMINAR un usuario
@api_router.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_by_admin(
    user_id: int, 
    current_admin: Annotated[models.User, Depends(get_current_active_admin)], # Requiere Admin
    db: Session = Depends(get_db)
):
    if not crud.delete_user(db, user_id):
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    # Retornar una respuesta vacía 204
    return {}

# Conectar el router a la aplicación principal
app.include_router(api_router)