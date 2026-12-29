
import { obtenerToken } from "./auth";

// =========================================================
// CONFIGURACIÓN DEL BACKEND
// =========================================================

const API_URL = "http://127.0.0.1:8000/api/usuarios";


// =========================================================
// FUNCIÓN GENERAL PARA LAS SOLICITUDES
// =========================================================

async function solicitarAPI(ruta = "", opciones = {}) {
  const token = obtenerToken();

  if (!token) {
    throw new Error("No hay una sesión activa. Inicia sesión nuevamente.");
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
      ...(opciones.body && {
        "Content-Type": "application/json",
      }),
      ...opciones.headers,
    },
  });

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    throw new Error(
      datos?.detail || "No fue posible completar la operación."
    );
  }

  return datos;
}


// =========================================================
// CONSULTAR TODOS LOS USUARIOS
// =========================================================

export async function obtenerUsuarios() {
  return await solicitarAPI("/");
}


// =========================================================
// CREAR UN USUARIO
// =========================================================

export async function crearUsuario(datos) {
  return await solicitarAPI("/", {
    method: "POST",
    body: JSON.stringify(datos),
  });
}


// =========================================================
// EDITAR UN USUARIO
// =========================================================

export async function editarUsuario(usuarioId, datos) {
  return await solicitarAPI(`/${usuarioId}`, {
    method: "PUT",
    body: JSON.stringify(datos),
  });
}


// =========================================================
// CAMBIAR ESTADO DEL USUARIO
// =========================================================

export async function cambiarEstadoUsuario(usuarioId, estado) {
  return await solicitarAPI(`/${usuarioId}/estado`, {
    method: "PATCH",
    body: JSON.stringify({ estado }),
  });
}


// =========================================================
// ELIMINAR UN USUARIO
// =========================================================

export async function eliminarUsuario(usuarioId) {
  return await solicitarAPI(`/${usuarioId}`, {
    method: "DELETE",
  });
}
