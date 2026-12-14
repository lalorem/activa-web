
import os
import pymysql

from dotenv import load_dotenv

load_dotenv()


def obtener_conexion():

    try:

        conexion = pymysql.connect(
            host=os.getenv("DB_HOST"),
            port=int(os.getenv("DB_PORT", 3306)),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME"),
            charset="utf8mb4",
            cursorclass=pymysql.cursors.DictCursor
        )

        return conexion

    except pymysql.MySQLError as error:

        print(f"Error de conexión con MySQL: {error}")
        raise
