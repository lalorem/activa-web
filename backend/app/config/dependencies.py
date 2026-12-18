
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import jwt

from app.config.security import decodificar_token
from app.models.usuario import obtener_usuario_por_id


# =========================================================
# CONFIGURACIÓN DE AUTENTICACIÓN
# =========================================================

esquema_bearer = HTTPBearer(auto_error=False)


# =========================================================
# OBTENER USUARIO AUTENTICADO
# =========================================================

def obtener_usuario_actual(
    credenciales: HTTPAuthorizationCredentials = Depends(esquema_bearer)
):

    if not credenciales:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No has iniciado sesión.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    token = credenciales.credentials

    try:
        datos_token = decodificar_token(token)

        usuario_id = datos_token.get("sub")

        if not usuario_id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token inválido."
            )

        usuario_id = int(usuario_id)

    except (jwt.PyJWTError, ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="La sesión no es válida o ha expirado.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    usuario = obtener_usuario_por_id(usuario_id)

    if not usuario or usuario["estado"] != "activo":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="El usuario no existe o está inactivo."
        )

    return {
        "id": usuario["id"],
        "nombre": usuario["nombre"],
        "correo": usuario["correo"],
        "rol": usuario["rol"]
    }
