
import re

from fastapi import HTTPException, status

from app.models.usuario import (
    obtener_usuarios,
    obtener_usuario_por_id,
    obtener_usuario_por_correo,
    crear_usuario as guardar_usuario,
    actualizar_usuario as modificar_usuario,
    actualizar_estado_usuario,
    eliminar_usuario as borrar_usuario
)

from app.config.security import crear_hash_password


# =========================================================
# CONFIGURACIÓN
# =========================================================

DOMINIO_INSTITUCIONAL = "@activa.com.co"

ROLES_PERMITIDOS = [
    "administrativo",
    "editor"
]

ESTADOS_PERMITIDOS = [
    "activo",
    "inactivo"
]


# =========================================================
# VALIDAR PERMISOS ADMINISTRATIVOS
# =========================================================

def verificar_administrador(usuario_actual: dict):

    if usuario_actual.get("rol") != "administrativo":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos para realizar esta operación."
        )


# =========================================================
# VALIDAR CORREO INSTITUCIONAL
# =========================================================

def validar_correo(correo: str):

    correo = correo.strip().lower()

    patron = r"^[a-zA-Z0-9._%+-]+@activa\.com\.co$"

    if not re.match(patron, correo):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Debes utilizar un correo institucional @activa.com.co."
        )

    return correo


# =========================================================
# VALIDAR ROL
# =========================================================

def validar_rol(rol: str):

    if rol not in ROLES_PERMITIDOS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El rol seleccionado no es válido."
        )


# =========================================================
# LISTAR USUARIOS
# =========================================================

def listar_usuarios(usuario_actual: dict):

    verificar_administrador(usuario_actual)

    return obtener_usuarios()


# =========================================================
# CREAR USUARIO
# =========================================================

def registrar_usuario(
    datos: dict,
    usuario_actual: dict
):

    verificar_administrador(usuario_actual)

    nombre = datos["nombre"].strip()
    correo = validar_correo(datos["correo"])
    password = datos["password"]
    rol = datos["rol"]
    estado = datos["estado"]

    if not nombre:
        raise HTTPException(
            status_code=400,
            detail="El nombre es obligatorio."
        )

    if len(nombre) > 150:
        raise HTTPException(
            status_code=400,
            detail="El nombre no puede superar los 150 caracteres."
        )

    if len(password) < 12:
        raise HTTPException(
            status_code=400,
            detail="La contraseña debe tener mínimo 12 caracteres."
        )

    validar_rol(rol)

    if estado not in ESTADOS_PERMITIDOS:
        raise HTTPException(
            status_code=400,
            detail="El estado seleccionado no es válido."
        )

    if obtener_usuario_por_correo(correo):
        raise HTTPException(
            status_code=409,
            detail="Ya existe un usuario registrado con ese correo."
        )

    password_hash = crear_hash_password(password)

    usuario_id = guardar_usuario(
        nombre=nombre,
        correo=correo,
        password_hash=password_hash,
        rol=rol,
        estado=estado
    )

    return {
        "mensaje": "Usuario creado correctamente.",
        "id": usuario_id
    }


# =========================================================
# EDITAR USUARIO
# =========================================================

def editar_usuario(
    usuario_id: int,
    datos: dict,
    usuario_actual: dict
):

    verificar_administrador(usuario_actual)

    usuario = obtener_usuario_por_id(usuario_id)

    if not usuario:
        raise HTTPException(
            status_code=404,
            detail="El usuario no existe."
        )

    nombre = datos["nombre"].strip()
    correo = validar_correo(datos["correo"])
    rol = datos["rol"]

    if not nombre or len(nombre) > 150:
        raise HTTPException(
            status_code=400,
            detail="El nombre es obligatorio y no puede superar los 150 caracteres."
        )

    validar_rol(rol)

    usuario_correo = obtener_usuario_por_correo(correo)

    if usuario_correo and usuario_correo["id"] != usuario_id:
        raise HTTPException(
            status_code=409,
            detail="Ese correo ya pertenece a otro usuario."
        )

    # Evitar quitar el último administrador activo.
    if (
        usuario["rol"] == "administrativo"
        and usuario["estado"] == "activo"
        and rol != "administrativo"
    ):
        administradores_activos = [
            u for u in obtener_usuarios()
            if u["rol"] == "administrativo"
            and u["estado"] == "activo"
        ]

        if len(administradores_activos) <= 1:
            raise HTTPException(
                status_code=400,
                detail="No puedes quitar el rol del último administrador activo."
            )

    modificar_usuario(
        usuario_id=usuario_id,
        nombre=nombre,
        correo=correo,
        rol=rol
    )

    return {
        "mensaje": "Usuario actualizado correctamente."
    }


# =========================================================
# CAMBIAR ESTADO
# =========================================================

def cambiar_estado_usuario(
    usuario_id: int,
    estado: str,
    usuario_actual: dict
):

    verificar_administrador(usuario_actual)

    if estado not in ESTADOS_PERMITIDOS:
        raise HTTPException(
            status_code=400,
            detail="El estado seleccionado no es válido."
        )

    usuario = obtener_usuario_por_id(usuario_id)

    if not usuario:
        raise HTTPException(
            status_code=404,
            detail="El usuario no existe."
        )

    if usuario_id == usuario_actual["id"] and estado == "inactivo":
        raise HTTPException(
            status_code=400,
            detail="No puedes desactivar tu propia cuenta."
        )

    if (
        usuario["rol"] == "administrativo"
        and usuario["estado"] == "activo"
        and estado == "inactivo"
    ):
        administradores_activos = [
            u for u in obtener_usuarios()
            if u["rol"] == "administrativo"
            and u["estado"] == "activo"
        ]

        if len(administradores_activos) <= 1:
            raise HTTPException(
                status_code=400,
                detail="No puedes desactivar el último administrador activo."
            )

    actualizar_estado_usuario(
        usuario_id=usuario_id,
        estado=estado
    )

    return {
        "mensaje": "Estado del usuario actualizado correctamente."
    }


# =========================================================
# ELIMINAR USUARIO
# =========================================================

def eliminar_usuario(
    usuario_id: int,
    usuario_actual: dict
):

    verificar_administrador(usuario_actual)

    usuario = obtener_usuario_por_id(usuario_id)

    if not usuario:
        raise HTTPException(
            status_code=404,
            detail="El usuario no existe."
        )

    if usuario_id == usuario_actual["id"]:
        raise HTTPException(
            status_code=400,
            detail="No puedes eliminar tu propia cuenta."
        )

    if (
        usuario["rol"] == "administrativo"
        and usuario["estado"] == "activo"
    ):
        administradores_activos = [
            u for u in obtener_usuarios()
            if u["rol"] == "administrativo"
            and u["estado"] == "activo"
        ]

        if len(administradores_activos) <= 1:
            raise HTTPException(
                status_code=400,
                detail="No puedes eliminar el último administrador activo."
            )

    borrar_usuario(usuario_id)

    return {
        "mensaje": "Usuario eliminado correctamente."
    }
