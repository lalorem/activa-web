
from getpass import getpass

from pwdlib import PasswordHash

from app.config.database import obtener_conexion


# =========================================================
# CONFIGURACIÓN
# =========================================================

password_hash = PasswordHash.recommended()


# =========================================================
# CREAR PRIMER ADMINISTRADOR
# =========================================================

def crear_administrador():

    print("\n====================================")
    print("  CREACIÓN DEL ADMINISTRADOR ACTIVA")
    print("====================================\n")

    conexion = obtener_conexion()

    try:
        with conexion.cursor() as cursor:

            # Comprobar si ya existe un administrador
            cursor.execute("""
                SELECT id
                FROM usuarios
                WHERE rol = 'administrativo'
                LIMIT 1
            """)

            administrador = cursor.fetchone()

            if administrador:
                print("Ya existe un usuario administrativo.")
                print("No se creó ningún usuario nuevo.")
                return

            # Solicitar información
            nombre = input("Nombre completo: ").strip()

            correo = input(
                "Correo institucional: "
            ).strip().lower()

            if not nombre:
                print("El nombre es obligatorio.")
                return

            if not correo.endswith("@activa.com.co"):
                print("Debes utilizar un correo @activa.com.co.")
                return

            if correo.count("@") != 1 or " " in correo:
                print("El correo no tiene un formato válido.")
                return

            # Comprobar que el correo no exista
            cursor.execute(
                "SELECT id FROM usuarios WHERE correo = %s LIMIT 1",
                (correo,)
            )

            usuario_existente = cursor.fetchone()

            if usuario_existente:
                print("Este correo ya está registrado.")
                return

            # Solicitar contraseña sin mostrarla
            password = getpass("Contraseña: ")
            confirmar_password = getpass("Confirmar contraseña: ")

            if len(password) < 12:
                print("La contraseña debe tener al menos 12 caracteres.")
                return

            if password != confirmar_password:
                print("Las contraseñas no coinciden.")
                return

            # Generar hash seguro
            password_seguro = password_hash.hash(password)

            # Insertar administrador
            cursor.execute("""
                INSERT INTO usuarios (
                    nombre,
                    correo,
                    password_hash,
                    rol,
                    estado
                )
                VALUES (%s, %s, %s, 'administrativo', 'activo')
            """, (
                nombre,
                correo,
                password_seguro
            ))

        conexion.commit()

        print("\n¡Administrador creado correctamente!")
        print(f"Nombre: {nombre}")
        print(f"Correo: {correo}")
        print("Rol: administrativo")
        print("Estado: activo")

    except Exception:
        conexion.rollback()
        print("\nNo fue posible crear el administrador.")
        raise

    finally:
        conexion.close()


if __name__ == "__main__":
    crear_administrador()
