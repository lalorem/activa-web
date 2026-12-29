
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

            return cursor.fetchone()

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
                    apellido,
                    correo,
                    password_hash,
                    rol,
                    estado,
                    foto_perfil,
                    creado_en,
                    actualizado_en
                FROM usuarios
                WHERE id = %s
                LIMIT 1
            """

            cursor.execute(consulta, (usuario_id,))

            return cursor.fetchone()

    finally:
        conexion.close()


# =========================================================
# LISTAR TODOS LOS USUARIOS
# =========================================================

def obtener_usuarios():

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                SELECT
                    id,
                    nombre,
                    correo,
                    rol,
                    estado,
                    creado_en,
                    actualizado_en
                FROM usuarios
                ORDER BY creado_en DESC
            """

            cursor.execute(consulta)

            return cursor.fetchall()

    finally:
        conexion.close()


# =========================================================
# CREAR USUARIO
# =========================================================

def crear_usuario(
    nombre: str,
    correo: str,
    password_hash: str,
    rol: str,
    estado: str
):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                INSERT INTO usuarios (
                    nombre,
                    correo,
                    password_hash,
                    rol,
                    estado
                )
                VALUES (%s, %s, %s, %s, %s)
            """

            cursor.execute(
                consulta,
                (
                    nombre,
                    correo,
                    password_hash,
                    rol,
                    estado
                )
            )

            usuario_id = cursor.lastrowid

        conexion.commit()

        return usuario_id

    except Exception:
        conexion.rollback()
        raise

    finally:
        conexion.close()


# =========================================================
# ACTUALIZAR DATOS DEL USUARIO
# =========================================================

def actualizar_usuario(
    usuario_id: int,
    nombre: str,
    correo: str,
    rol: str
):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                UPDATE usuarios
                SET
                    nombre = %s,
                    correo = %s,
                    rol = %s
                WHERE id = %s
            """

            cursor.execute(
                consulta,
                (
                    nombre,
                    correo,
                    rol,
                    usuario_id
                )
            )

            filas_afectadas = cursor.rowcount

        conexion.commit()

        return filas_afectadas

    except Exception:
        conexion.rollback()
        raise

    finally:
        conexion.close()


# =========================================================
# CAMBIAR ESTADO DEL USUARIO
# =========================================================

def actualizar_estado_usuario(
    usuario_id: int,
    estado: str
):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                UPDATE usuarios
                SET estado = %s
                WHERE id = %s
            """

            cursor.execute(
                consulta,
                (estado, usuario_id)
            )

            filas_afectadas = cursor.rowcount

        conexion.commit()

        return filas_afectadas

    except Exception:
        conexion.rollback()
        raise

    finally:
        conexion.close()


# =========================================================
# ELIMINAR USUARIO
# =========================================================

def eliminar_usuario(usuario_id: int):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                DELETE FROM usuarios
                WHERE id = %s
            """

            cursor.execute(
                consulta,
                (usuario_id,)
            )

            filas_afectadas = cursor.rowcount

        conexion.commit()

        return filas_afectadas

    except Exception:
        conexion.rollback()
        raise

    finally:
        conexion.close()


# =========================================================
# ACTUALIZAR PERFIL PERSONAL
# =========================================================

def actualizar_perfil(
    usuario_id: int,
    nombre: str,
    apellido: str
):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                UPDATE usuarios
                SET
                    nombre = %s,
                    apellido = %s
                WHERE id = %s
            """

            cursor.execute(
                consulta,
                (nombre, apellido, usuario_id)
            )

            filas_afectadas = cursor.rowcount

        conexion.commit()

        return filas_afectadas

    except Exception:
        conexion.rollback()
        raise

    finally:
        conexion.close()


# =========================================================
# ACTUALIZAR FOTO DE PERFIL
# =========================================================

def actualizar_foto_perfil(
    usuario_id: int,
    foto_perfil: str | None
):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                UPDATE usuarios
                SET foto_perfil = %s
                WHERE id = %s
            """

            cursor.execute(
                consulta,
                (foto_perfil, usuario_id)
            )

            filas_afectadas = cursor.rowcount

        conexion.commit()

        return filas_afectadas

    except Exception:
        conexion.rollback()
        raise

    finally:
        conexion.close()


# =========================================================
# CONSULTAR INFORMACIÓN DEL PERFIL
# =========================================================

def obtener_perfil(usuario_id: int):

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            consulta = """
                SELECT
                    id,
                    nombre,
                    apellido,
                    correo,
                    rol,
                    estado,
                    foto_perfil,
                    creado_en
                FROM usuarios
                WHERE id = %s
                LIMIT 1
            """

            cursor.execute(consulta, (usuario_id,))

            return cursor.fetchone()

    finally:
        conexion.close()


# =========================================================
# ACTUALIZAR CONTRASEÑA
# =========================================================

def actualizar_password(usuario_id, password_hash):

    conexion = obtener_conexion()

    try:

        with conexion.cursor() as cursor:

            consulta = """
                UPDATE usuarios
                SET password_hash = %s
                WHERE id = %s
            """

            cursor.execute(
                consulta,
                (password_hash, usuario_id)
            )

            filas = cursor.rowcount

        conexion.commit()

        return filas

    except Exception:

        conexion.rollback()
        raise

    finally:

        conexion.close()
