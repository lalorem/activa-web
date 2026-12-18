
from app.config.database import obtener_conexion


# =========================================================
# BUSCAR USUARIO POR CORREO
# =========================================================

def obtener_usuario_por_correo(correo: str):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                SELECT
                    id,
                    nombre,
                    correo,
                    password_hash,
                    rol,
                    estado,
                    creado_en,
                    actualizado_en
                FROM usuarios
                WHERE correo = %s
                LIMIT 1
            """

            cursor.execute(
                consulta,
                (correo.strip().lower(),)
            )

            usuario = cursor.fetchone()

        return usuario

    finally:
        conexion.close()


# =========================================================
# BUSCAR USUARIO POR ID
# =========================================================

def obtener_usuario_por_id(usuario_id: int):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                SELECT
                    id,
                    nombre,
                    correo,
                    password_hash,
                    rol,
                    estado,
                    creado_en,
                    actualizado_en
                FROM usuarios
                WHERE id = %s
                LIMIT 1
            """

            cursor.execute(
                consulta,
                (usuario_id,)
            )

            usuario = cursor.fetchone()

        return usuario

    finally:
        conexion.close()
