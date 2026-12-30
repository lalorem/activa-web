import uuid
from pathlib import Path

from fastapi import HTTPException, status, UploadFile

from app.models.usuario import (
    obtener_perfil,
    obtener_usuario_por_id,
    actualizar_perfil,
    actualizar_foto_perfil,
    actualizar_password
)

from app.config.security import (
    verificar_password,
    crear_hash_password
)


# =========================================================
# CONFIGURACIÓN DE FOTOGRAFÍAS
# =========================================================

CARPETA_PERFILES = (
    Path(__file__).resolve().parents[2]
    / "uploads"
    / "perfiles"
)

EXTENSIONES_PERMITIDAS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".webp"
}

TAMANO_MAXIMO = 5 * 1024 * 1024


# =========================================================
# CONSULTAR PERFIL
# =========================================================

def consultar_perfil(usuario_actual: dict):

    perfil = obtener_perfil(usuario_actual["id"])

    if not perfil:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No se encontró la información del perfil."
        )

    return perfil


# =========================================================
# EDITAR INFORMACIÓN PERSONAL
# =========================================================

def editar_perfil(
    datos: dict,
    usuario_actual: dict
):

    nombre = datos["nombre"].strip()
    apellido = datos["apellido"].strip()

    if not nombre:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El nombre es obligatorio."
        )

    if not apellido:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El apellido es obligatorio."
        )

    if len(nombre) > 150 or len(apellido) > 150:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El nombre y el apellido no pueden superar los 150 caracteres."
        )

    filas = actualizar_perfil(
        usuario_id=usuario_actual["id"],
        nombre=nombre,
        apellido=apellido
    )

    if filas == 0:
        perfil = obtener_perfil(usuario_actual["id"])

        if not perfil:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No se encontró el usuario."
            )

    return {
        "mensaje": "Tu información personal se actualizó correctamente."
    }


# =========================================================
# ELIMINAR FOTO DE PERFIL
# =========================================================

def eliminar_foto_perfil(usuario_actual: dict):

    perfil = obtener_perfil(usuario_actual["id"])

    if not perfil:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No se encontró el usuario."
        )

    actualizar_foto_perfil(
        usuario_id=usuario_actual["id"],
        foto_perfil=None
    )

    if perfil.get("foto_perfil"):

        ruta_anterior = (
            CARPETA_PERFILES
            / Path(perfil["foto_perfil"]).name
        )

        if (
            ruta_anterior.parent == CARPETA_PERFILES
            and ruta_anterior.is_file()
        ):
            ruta_anterior.unlink()

    return {
        "mensaje": "La fotografía de perfil se eliminó correctamente."
    }


# =========================================================
# CAMBIAR CONTRASEÑA
# =========================================================

def cambiar_password(
    password_actual: str,
    password_nueva: str,
    usuario_actual: dict
):

    usuario = obtener_usuario_por_id(usuario_actual["id"])

    if not usuario:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No se encontró el usuario."
        )

    # Verificar contraseña actual
    if not verificar_password(
        password_actual,
        usuario["password_hash"]
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La contraseña actual es incorrecta."
        )

    # Evitar reutilizar la misma contraseña
    if password_actual == password_nueva:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La nueva contraseña debe ser diferente a la actual."
        )

    # Validar longitud
    if len(password_nueva) < 12:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La nueva contraseña debe tener al menos 12 caracteres."
        )

    # Generar hash seguro con Argon2
    nuevo_hash = crear_hash_password(password_nueva)

    # Guardar nueva contraseña
    actualizar_password(
        usuario_id=usuario_actual["id"],
        password_hash=nuevo_hash
    )

    return {
        "mensaje": "Tu contraseña se actualizó correctamente."
    }


# =========================================================
# SUBIR FOTO DE PERFIL
# =========================================================

async def subir_foto_perfil(
    archivo: UploadFile,
    usuario_actual: dict
):

    # Validar extensión
    extension = Path(archivo.filename or "").suffix.lower()

    if extension not in EXTENSIONES_PERMITIDAS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Formato no permitido. Utiliza JPG, PNG o WEBP."
        )

    # Leer archivo y validar tamaño
    contenido = await archivo.read(TAMANO_MAXIMO + 1)

    if not contenido:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo está vacío."
        )

    if len(contenido) > TAMANO_MAXIMO:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La fotografía no puede superar los 5 MB."
        )

    # Validar tipo MIME
    tipos_mime = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp"
    }

    if archivo.content_type != tipos_mime[extension]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El tipo de archivo no coincide con su extensión."
        )

    # Verificar la firma real del archivo
    firmas = {
        ".jpg": lambda data: data.startswith(b"\xff\xd8\xff"),
        ".jpeg": lambda data: data.startswith(b"\xff\xd8\xff"),
        ".png": lambda data: data.startswith(b"\x89PNG\r\n\x1a\n"),
        ".webp": lambda data: (
            data.startswith(b"RIFF")
            and data[8:12] == b"WEBP"
        )
    }

    if not firmas[extension](contenido):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo no es una imagen válida."
        )

    # Consultar perfil actual
    perfil_anterior = obtener_perfil(usuario_actual["id"])

    if not perfil_anterior:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No se encontró el usuario."
        )

    # Crear carpeta si no existe
    CARPETA_PERFILES.mkdir(
        parents=True,
        exist_ok=True
    )

    # Generar nombre único
    nombre_archivo = f"{uuid.uuid4().hex}{extension}"

    ruta_archivo = CARPETA_PERFILES / nombre_archivo

    # Guardar fotografía
    with open(ruta_archivo, "wb") as imagen:
        imagen.write(contenido)

    try:

        actualizar_foto_perfil(
            usuario_id=usuario_actual["id"],
            foto_perfil=f"/uploads/perfiles/{nombre_archivo}"
        )

    except Exception:

        if ruta_archivo.exists():
            ruta_archivo.unlink()

        raise

    # Eliminar fotografía anterior
    if perfil_anterior.get("foto_perfil"):

        ruta_anterior = (
            CARPETA_PERFILES
            / Path(perfil_anterior["foto_perfil"]).name
        )

        if (
            ruta_anterior.parent == CARPETA_PERFILES
            and ruta_anterior != ruta_archivo
            and ruta_anterior.is_file()
        ):
            ruta_anterior.unlink()

    return {
        "mensaje": "La fotografía se actualizó correctamente.",
        "foto_perfil": f"/uploads/perfiles/{nombre_archivo}"
    }
