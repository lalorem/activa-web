
from fastapi import HTTPException, status

from app.models.usuario import obtener_usuario_por_correo
from app.config.security import (
    verificar_password,
    crear_token_acceso
)


# =========================================================
# INICIAR SESIÓN
# =========================================================

def iniciar_sesion(correo: str, password: str):

    # Normalizar el correo
    correo = correo.strip().lower()

    # Buscar el usuario en MySQL
    usuario = obtener_usuario_por_correo(correo)

    # Validar que exista y que esté activo
    if not usuario or usuario["estado"] != "activo":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Correo o contraseña incorrectos."
        )

    # Verificar la contraseña con Argon2
    if not verificar_password(
        password,
        usuario["password_hash"]
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Correo o contraseña incorrectos."
        )

    # Generar token JWT
    token = crear_token_acceso({
        "sub": str(usuario["id"])
    })

    # Respuesta sin incluir la contraseña ni su hash
    return {
        "access_token": token,
        "token_type": "bearer",
        "usuario": {
            "id": usuario["id"],
            "nombre": usuario["nombre"],
            "correo": usuario["correo"],
            "rol": usuario["rol"]
        }
    }
