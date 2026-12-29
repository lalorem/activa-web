
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config.database import obtener_conexion
from app.routes.auth import router as auth_router
from app.routes.usuarios import router as usuarios_router
from app.routes.perfil import router as perfil_router


# =========================================================
# CARPETA DE ARCHIVOS
# =========================================================

CARPETA_UPLOADS = Path(__file__).resolve().parent / "uploads"

CARPETA_PERFILES = CARPETA_UPLOADS / "perfiles"

CARPETA_PERFILES.mkdir(parents=True, exist_ok=True)


# =========================================================
# CONFIGURACIÓN DE LA API
# =========================================================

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
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# ARCHIVOS ESTÁTICOS
# =========================================================

app.mount(
    "/uploads",
    StaticFiles(directory=str(CARPETA_UPLOADS)),
    name="uploads"
)


# =========================================================
# REGISTRO DE RUTAS
# =========================================================

app.include_router(auth_router)
app.include_router(usuarios_router)
app.include_router(perfil_router)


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
