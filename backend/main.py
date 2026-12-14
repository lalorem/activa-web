
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.database import obtener_conexion

app = FastAPI(
    title="ACTIVA API",
    description="Backend administrativo de ACTIVA",
    version="1.0.0"
)

# Configuración CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def inicio():

    return {
        "mensaje": "Bienvenido a la API de ACTIVA",
        "estado": "Funcionando"
    }


@app.get("/api/estado-db")
def estado_base_datos():

    conexion = obtener_conexion()

    try:

        with conexion.cursor() as cursor:

            cursor.execute("SELECT DATABASE() AS nombre")

            resultado = cursor.fetchone()

        return {
            "conexion": "Exitosa",
            "base_datos": resultado["nombre"]
        }

    finally:

        conexion.close()
