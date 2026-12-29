
from typing import Literal

from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, EmailStr, Field

from app.config.dependencies import obtener_usuario_actual
from app.controllers.usuario_controller import (
    listar_usuarios,
    registrar_usuario,
    editar_usuario,
    cambiar_estado_usuario,
    eliminar_usuario,
)

router = APIRouter(prefix="/api/usuarios", tags=["Usuarios"])


# MODELOS DE DATOS

class CrearUsuarioRequest(BaseModel):
    nombre: str = Field(min_length=2, max_length=150)
    correo: EmailStr
    password: str = Field(min_length=12, max_length=128)
    rol: Literal["administrativo", "editor"]
    estado: Literal["activo", "inactivo"] = "activo"


class EditarUsuarioRequest(BaseModel):
    nombre: str = Field(min_length=2, max_length=150)
    correo: EmailStr
    rol: Literal["administrativo", "editor"]


class CambiarEstadoRequest(BaseModel):
    estado: Literal["activo", "inactivo"]


# CONSULTAR USUARIOS

@router.get("/")
def obtener_usuarios(
    usuario_actual: dict = Depends(obtener_usuario_actual)
):
    return listar_usuarios(usuario_actual)


# CREAR USUARIO

@router.post("/", status_code=status.HTTP_201_CREATED)
def crear_usuario(
    datos: CrearUsuarioRequest,
    usuario_actual: dict = Depends(obtener_usuario_actual)
):
    return registrar_usuario(
        datos.model_dump(),
        usuario_actual
    )


# EDITAR USUARIO

@router.put("/{usuario_id}")
def actualizar_usuario(
    usuario_id: int,
    datos: EditarUsuarioRequest,
    usuario_actual: dict = Depends(obtener_usuario_actual)
):
    return editar_usuario(
        usuario_id,
        datos.model_dump(),
        usuario_actual
    )


# ACTIVAR O DESACTIVAR USUARIO

@router.patch("/{usuario_id}/estado")
def actualizar_estado(
    usuario_id: int,
    datos: CambiarEstadoRequest,
    usuario_actual: dict = Depends(obtener_usuario_actual)
):
    return cambiar_estado_usuario(
        usuario_id,
        datos.estado,
        usuario_actual
    )


# ELIMINAR USUARIO

@router.delete("/{usuario_id}")
def borrar_usuario(
    usuario_id: int,
    usuario_actual: dict = Depends(obtener_usuario_actual)
):
    return eliminar_usuario(
        usuario_id,
        usuario_actual
    )
