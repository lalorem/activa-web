
import os
from datetime import datetime, timedelta, timezone

import jwt
from dotenv import load_dotenv
from pwdlib import PasswordHash

load_dotenv()

# =========================================================
# CONFIGURACIÓN JWT
# =========================================================

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

JWT_ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 60

if not JWT_SECRET_KEY:
    raise RuntimeError(
        "No se encontró JWT_SECRET_KEY en el archivo .env"
    )


# =========================================================
# CONFIGURACIÓN DE CONTRASEÑAS
# =========================================================

password_hash = PasswordHash.recommended()


def crear_hash_password(password: str) -> str:
    """Genera un hash seguro de la contraseña."""
    return password_hash.hash(password)


def verificar_password(
    password: str,
    password_guardado: str
) -> bool:
    """Comprueba una contraseña contra su hash."""
    return password_hash.verify(password, password_guardado)


# =========================================================
# GENERACIÓN DE TOKEN
# =========================================================

def crear_token_acceso(datos: dict) -> str:

    datos_token = datos.copy()

    fecha_expiracion = (
        datetime.now(timezone.utc)
        + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    datos_token.update({
        "exp": fecha_expiracion
    })

    token = jwt.encode(
        datos_token,
        JWT_SECRET_KEY,
        algorithm=JWT_ALGORITHM
    )

    return token


# =========================================================
# VALIDACIÓN DE TOKEN
# =========================================================

def decodificar_token(token: str) -> dict:

    return jwt.decode(
        token,
        JWT_SECRET_KEY,
        algorithms=[JWT_ALGORITHM]
    )
