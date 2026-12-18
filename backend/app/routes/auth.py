
from fastapi import APIRouter, Depends
from pydantic import BaseModel, EmailStr, Field

from app.controllers.auth_controller import iniciar_sesion
from app.config.dependencies import obtener_usuario_actual


# =========================================================
# CONFIGURACIÓN DE RUTAS
# =========================================================

router = APIRouter(
    prefix="/api/auth",
    tags=["Autenticación"]
)


# =========================================================
# MODELO DE INICIO DE SESIÓN
# =========================================================

class LoginRequest(BaseModel):

    correo: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128
    )


# =========================================================
# INICIAR SESIÓN
# =========================================================

@router.post("/login")
def login(datos: LoginRequest):

    return iniciar_sesion(
        correo=str(datos.correo),
        password=datos.password
    )


# =========================================================
# CONSULTAR USUARIO AUTENTICADO
# =========================================================

@router.get("/me")
def usuario_actual(
    usuario: dict = Depends(obtener_usuario_actual)
):

    return {
        "autenticado": True,
        "usuario": usuario
    }
