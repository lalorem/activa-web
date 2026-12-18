
// =========================================================
// CONFIGURACIÓN DEL BACKEND
// =========================================================

const API_URL = "http://127.0.0.1:8000";


// =========================================================
// INICIAR SESIÓN
// =========================================================

export async function iniciarSesion(correo, password, mantenerSesion) {
  const respuesta = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      correo,
      password,
    }),
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      datos.detail || "No fue posible iniciar sesión."
    );
  }

  const almacenamiento = mantenerSesion
    ? localStorage
    : sessionStorage;

  // Evitar que queden sesiones anteriores en ambos almacenamientos.
  localStorage.removeItem("activa_token");
  localStorage.removeItem("activa_usuario");
  sessionStorage.removeItem("activa_token");
  sessionStorage.removeItem("activa_usuario");

  almacenamiento.setItem("activa_token", datos.access_token);
  almacenamiento.setItem(
    "activa_usuario",
    JSON.stringify(datos.usuario)
  );

  return datos.usuario;
}


// =========================================================
// OBTENER SESIÓN ACTUAL
// =========================================================

export function obtenerToken() {
  return (
    localStorage.getItem("activa_token") ||
    sessionStorage.getItem("activa_token")
  );
}


export function obtenerUsuarioGuardado() {
  const usuario =
    localStorage.getItem("activa_usuario") ||
    sessionStorage.getItem("activa_usuario");

  if (!usuario) {
    return null;
  }

  try {
    return JSON.parse(usuario);
  } catch {
    cerrarSesion();
    return null;
  }
}


// =========================================================
// CERRAR SESIÓN
// =========================================================

export function cerrarSesion() {
  localStorage.removeItem("activa_token");
  localStorage.removeItem("activa_usuario");

  sessionStorage.removeItem("activa_token");
  sessionStorage.removeItem("activa_usuario");
}


// =========================================================
// VERIFICAR SESIÓN CON EL BACKEND
// =========================================================

export async function verificarSesion() {
  const token = obtenerToken();

  if (!token) {
    return null;
  }

  try {
    const respuesta = await fetch(`${API_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    if (!respuesta.ok) {
      cerrarSesion();
      return null;
    }

    const datos = await respuesta.json();

    const usuario = datos.usuario;

    const almacenamiento = localStorage.getItem("activa_token")
      ? localStorage
      : sessionStorage;

    almacenamiento.setItem(
      "activa_usuario",
      JSON.stringify(usuario)
    );

    return usuario;

  } catch {
    // Si el servidor no responde, no se permite entrar.
    return null;
  }
}
