
from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
    status
)

from pydantic import BaseModel, Field

from app.config.dependencies import obtener_usuario_actual

from app.controllers.perfil_controller import (
    consultar_perfil,
    editar_perfil,
    eliminar_foto_perfil,
    cambiar_password,
    subir_foto_perfil
)


# =========================================================
# CONFIGURACIÓN DE RUTAS
# =========================================================

router = APIRouter(
    prefix="/api/perfil",
    tags=["Perfil"]
)


# =========================================================
# MODELO PARA EDITAR INFORMACIÓN PERSONAL
# =========================================================

class EditarPerfilRequest(BaseModel):

    nombre: str = Field(min_length=1, max_length=150)
    apellido: str = Field(min_length=1, max_length=150)


# =========================================================
# MODELO PARA CAMBIAR CONTRASEÑA
# =========================================================

class CambiarPasswordRequest(BaseModel):

    password_actual: str = Field(min_length=1, max_length=128)
    password_nueva: str = Field(min_length=12, max_length=128)
    confirmar_password: str = Field(min_length=12, max_length=128)


# =========================================================
# CONSULTAR PERFIL
# =========================================================

@router.get("/me")
def obtener_mi_perfil(
    usuario: dict = Depends(obtener_usuario_actual)
):

    return consultar_perfil(usuario)


# =========================================================
# ACTUALIZAR PERFIL
# =========================================================

@router.put("/me")
def actualizar_mi_perfil(
    datos: EditarPerfilRequest,
    usuario: dict = Depends(obtener_usuario_actual)
):

    return editar_perfil(
        datos.model_dump(),
        usuario
    )


# =========================================================
# SUBIR FOTO DE PERFIL
# =========================================================

@router.post("/foto")
async def cargar_foto_perfil(
    archivo: UploadFile = File(...),
    usuario: dict = Depends(obtener_usuario_actual)
):

    return await subir_foto_perfil(
        archivo=archivo,
        usuario_actual=usuario
    )


# =========================================================
# ELIMINAR FOTO DE PERFIL
# =========================================================

@router.delete("/foto")
def borrar_foto_perfil(
    usuario: dict = Depends(obtener_usuario_actual)
):

    return eliminar_foto_perfil(usuario)


# =========================================================
# CAMBIAR CONTRASEÑA
# =========================================================

@router.put("/cambiar-password")
def actualizar_mi_password(
    datos: CambiarPasswordRequest,
    usuario: dict = Depends(obtener_usuario_actual)
):

    if datos.password_nueva != datos.confirmar_password:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La nueva contraseña y su confirmación no coinciden."
        )

    return cambiar_password(
        password_actual=datos.password_actual,
        password_nueva=datos.password_nueva,
        usuario_actual=usuario
    )
