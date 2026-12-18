
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.database import obtener_conexion
from app.routes.auth import router as auth_router

app = FastAPI(
    title="ACTIVA API",
    description="Backend administrativo de ACTIVA",
    version="1.0.0"
)

# =========================================================
# CONFIGURACIÓN CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Sitio público
        "http://localhost:5174",  # Panel administrativo
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)


# =========================================================
# RUTA PRINCIPAL
# =========================================================

@app.get("/")
def inicio():

    return {
        "mensaje": "Bienvenido a la API de ACTIVA",
        "estado": "Funcionando"
    }


# =========================================================
# ESTADO DE CONEXIÓN CON MYSQL
# =========================================================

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
