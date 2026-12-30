
import { useCallback, useEffect, useRef, useState } from "react";

import {
  UserRound,
  Camera,
  Trash2,
  Save,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Mail,
  User,
  CalendarDays,
} from "lucide-react";

import { obtenerToken } from "../../services/auth";
import "../../css/perfil.css";

const API_URL = "http://127.0.0.1:8000";

// =====================================================
// COMPONENTE PERFIL
// =====================================================

function Perfil() {

  // ===================================================
  // ESTADOS
  // ===================================================

  const [perfil, setPerfil] = useState(null);

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [eliminandoFoto, setEliminandoFoto] = useState(false);
  const [cambiandoPassword, setCambiandoPassword] = useState(false);

  const [mensaje, setMensaje] = useState(null);

  const [passwordActual, setPasswordActual] = useState("");
  const [passwordNueva, setPasswordNueva] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");

  const [mostrarActual, setMostrarActual] = useState(false);
  const [mostrarNueva, setMostrarNueva] = useState(false);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  const [versionFoto, setVersionFoto] = useState(Date.now());
  const [errorFoto, setErrorFoto] = useState(false);

  const inputFotoRef = useRef(null);

  const token = obtenerToken();

  // ===================================================
  // PETICIONES AL BACKEND
  // ===================================================

  const realizarPeticion = useCallback(async (url, opciones = {}) => {

    const respuesta = await fetch(`${API_URL}${url}`, {
      ...opciones,

      headers: {
        Authorization: `Bearer ${token}`,
        ...opciones.headers,
      },
    });

    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
      throw new Error(
        datos.detail ||
        datos.mensaje ||
        "No fue posible completar la operación."
      );
    }

    return datos;

  }, [token]);

  // ===================================================
  // CARGAR PERFIL
  // ===================================================

  const cargarPerfil = useCallback(async (mostrarCarga = false) => {

    try {

      if (mostrarCarga) {
        setCargando(true);
      }

      const datos = await realizarPeticion("/api/perfil/me");

      setPerfil(datos);
      setNombre(datos.nombre || "");
      setApellido(datos.apellido || "");

      setErrorFoto(false);

      return true;

    } catch (error) {

      setMensaje({
        tipo: "error",
        texto: error.message,
      });

      return false;

    } finally {

      if (mostrarCarga) {
        setCargando(false);
      }

    }

  }, [realizarPeticion]);

  // ===================================================
  // CARGA INICIAL
  // ===================================================

  useEffect(() => {

    cargarPerfil(true);

  }, [cargarPerfil]);

  // ===================================================
  // ACTUALIZAR INFORMACIÓN PERSONAL
  // ===================================================

  async function guardarPerfil(evento) {

    evento.preventDefault();

    if (guardando) return;

    if (!nombre.trim() || !apellido.trim()) {

      setMensaje({
        tipo: "error",
        texto: "Escribe tu nombre y apellido.",
      });

      return;
    }

    try {

      setGuardando(true);
      setMensaje(null);

      await realizarPeticion("/api/perfil/me", {

        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          nombre: nombre.trim(),
          apellido: apellido.trim(),
        }),

      });

      const actualizado = await cargarPerfil();

      if (!actualizado) {
        throw new Error(
          "Los cambios se enviaron, pero no fue posible actualizar la información mostrada."
        );
      }

      setMensaje({
        tipo: "exito",
        texto: "Tu información personal se actualizó correctamente.",
      });

    } catch (error) {

      setMensaje({
        tipo: "error",
        texto: error.message,
      });

    } finally {

      setGuardando(false);

    }

  }

  // ===================================================
  // SELECCIONAR FOTO
  // ===================================================

  function seleccionarFoto() {

    inputFotoRef.current?.click();

  }

  // ===================================================
  // SUBIR FOTO DE PERFIL
  // ===================================================

  async function subirFoto(evento) {

    const archivo = evento.target.files?.[0];

    if (!archivo) return;

    const tiposPermitidos = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!tiposPermitidos.includes(archivo.type)) {

      setMensaje({
        tipo: "error",
        texto: "Selecciona una imagen JPG, PNG o WEBP.",
      });

      evento.target.value = "";
      return;
    }

    if (archivo.size > 5 * 1024 * 1024) {

      setMensaje({
        tipo: "error",
        texto: "La imagen no puede superar los 5 MB.",
      });

      evento.target.value = "";
      return;
    }

    try {

      setSubiendoFoto(true);
      setMensaje(null);

      const formulario = new FormData();

      formulario.append("archivo", archivo);

      await realizarPeticion("/api/perfil/foto", {

        method: "POST",

        body: formulario,

      });

      const actualizado = await cargarPerfil();

      if (!actualizado) {
        throw new Error(
          "La fotografía se envió, pero no fue posible actualizar el perfil."
        );
      }

      setVersionFoto(Date.now());
      setErrorFoto(false);

      setMensaje({
        tipo: "exito",
        texto: "Tu foto de perfil se actualizó correctamente.",
      });

    } catch (error) {

      setMensaje({
        tipo: "error",
        texto: error.message,
      });

    } finally {

      setSubiendoFoto(false);

      if (evento.target) {
        evento.target.value = "";
      }

    }

  }

  // ===================================================
  // ELIMINAR FOTO
  // ===================================================

  async function eliminarFoto() {

    if (eliminandoFoto || subiendoFoto) return;

    const confirmar = window.confirm(
      "¿Estás segura de que deseas eliminar tu foto de perfil?"
    );

    if (!confirmar) return;

    try {

      setEliminandoFoto(true);
      setMensaje(null);

      await realizarPeticion("/api/perfil/foto", {
        method: "DELETE",
      });

      const actualizado = await cargarPerfil();

      if (!actualizado) {
        throw new Error(
          "La foto se eliminó, pero no fue posible actualizar el perfil."
        );
      }

      setVersionFoto(Date.now());
      setErrorFoto(false);

      setMensaje({
        tipo: "exito",
        texto: "Tu foto de perfil fue eliminada.",
      });

    } catch (error) {

      setMensaje({
        tipo: "error",
        texto: error.message,
      });

    } finally {

      setEliminandoFoto(false);

    }

  }

  // ===================================================
  // CAMBIAR CONTRASEÑA
  // ===================================================

  async function guardarPassword(evento) {

    evento.preventDefault();

    if (cambiandoPassword) return;

    if (!passwordActual || !passwordNueva || !confirmarPassword) {

      setMensaje({
        tipo: "error",
        texto: "Completa todos los campos de contraseña.",
      });

      return;
    }

    if (passwordNueva.length < 12) {

      setMensaje({
        tipo: "error",
        texto: "La nueva contraseña debe tener mínimo 12 caracteres.",
      });

      return;
    }

    if (passwordNueva !== confirmarPassword) {

      setMensaje({
        tipo: "error",
        texto: "Las contraseñas nuevas no coinciden.",
      });

      return;
    }

    try {

      setCambiandoPassword(true);
      setMensaje(null);

      await realizarPeticion("/api/perfil/cambiar-password", {

        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          password_actual: passwordActual,
          password_nueva: passwordNueva,
          confirmar_password: confirmarPassword,

        }),

      });

      setPasswordActual("");
      setPasswordNueva("");
      setConfirmarPassword("");

      setMostrarActual(false);
      setMostrarNueva(false);
      setMostrarConfirmacion(false);

      setMensaje({
        tipo: "exito",
        texto: "Tu contraseña se cambió correctamente.",
      });

    } catch (error) {

      setMensaje({
        tipo: "error",
        texto: error.message,
      });

    } finally {

      setCambiandoPassword(false);

    }

  }

  // ===================================================
  // ESTADOS DE CARGA Y ERROR
  // ===================================================

  if (cargando) {

    return (

      <div className="perfil-cargando">

        <span
          className="perfil-spinner"
          aria-hidden="true"
        />

        <p>Cargando información de tu perfil...</p>

      </div>

    );

  }

  if (!perfil) {

    return (

      <div className="perfil-error">

        <AlertCircle size={25} />

        <p>No fue posible cargar tu perfil.</p>

        <button
          type="button"
          onClick={() => cargarPerfil(true)}
        >
          Intentar nuevamente
        </button>

      </div>

    );

  }

  // ===================================================
  // DATOS VISUALES
  // ===================================================

  const nombreCompleto =
    `${perfil.nombre || ""} ${perfil.apellido || ""}`.trim();

  const rol =
    perfil.rol === "administrativo"
      ? "Administrador"
      : "Editor";

  const estado =
    perfil.estado === "activo"
      ? "Activo"
      : "Inactivo";

  const fotoUrl = perfil.foto_perfil
    ? `${API_URL}${perfil.foto_perfil}?v=${versionFoto}`
    : null;

  const fechaCreacion = perfil.creado_en
    ? new Date(perfil.creado_en).toLocaleDateString("es-CO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "No disponible";

  // ===================================================
  // INTERFAZ
  // ===================================================

  return (

    <div className="perfil-pagina">

      {/* ENCABEZADO */}

      <div className="perfil-encabezado">

        <div>

          <span className="perfil-etiqueta">
            ADMINISTRACIÓN ACTIVA
          </span>

          <h1>Mi perfil</h1>

          <p>
            Administra tu información personal y la seguridad de tu cuenta.
          </p>

        </div>

        <div className="perfil-encabezado-icono">
          <UserRound size={27} />
        </div>

      </div>

      {/* MENSAJES */}

      {mensaje && (

        <div className={`perfil-mensaje perfil-mensaje-${mensaje.tipo}`}>

          {mensaje.tipo === "exito" ? (
            <CheckCircle2 size={19} />
          ) : (
            <AlertCircle size={19} />
          )}

          <span>{mensaje.texto}</span>

          <button
            type="button"
            onClick={() => setMensaje(null)}
            aria-label="Cerrar mensaje"
          >
            ×
          </button>

        </div>

      )}

      {/* CONTENIDO */}

      <div className="perfil-contenido">

        {/* INFORMACIÓN PERSONAL */}

        <section className="perfil-seccion perfil-seccion-personal">

          <div className="perfil-seccion-titulo">

            <div className="perfil-titulo-icono">
              <User size={20} />
            </div>

            <div>
              <h2>Información personal</h2>
              <p>Actualiza los datos asociados a tu cuenta.</p>
            </div>

          </div>

          {/* FOTO DE PERFIL */}

          <div className="perfil-foto-contenedor">

            <div className="perfil-avatar">

              {fotoUrl && !errorFoto ? (

                <img
                  src={fotoUrl}
                  alt="Foto de perfil"
                  onError={() => setErrorFoto(true)}
                />

              ) : (

                <UserRound size={49} strokeWidth={1.5} />

              )}

            </div>

            <div className="perfil-foto-info">

              <strong>Foto de perfil</strong>

              <p>
                Personaliza tu cuenta con una fotografía.
                Formatos JPG, PNG o WEBP. Máximo 5 MB.
              </p>

              <div className="perfil-foto-acciones">

                <button
                  type="button"
                  className="perfil-boton-foto"
                  onClick={seleccionarFoto}
                  disabled={subiendoFoto || eliminandoFoto}
                >

                  {subiendoFoto ? (
                    <span className="perfil-spinner" aria-hidden="true" />
                  ) : (
                    <Camera size={16} />
                  )}

                  {subiendoFoto ? "Subiendo..." : "Cambiar foto"}

                </button>

                {perfil.foto_perfil && (

                  <button
                    type="button"
                    className="perfil-boton-eliminar"
                    onClick={eliminarFoto}
                    disabled={subiendoFoto || eliminandoFoto}
                  >

                    {eliminandoFoto ? (
                      <span className="perfil-spinner" aria-hidden="true" />
                    ) : (
                      <Trash2 size={16} />
                    )}

                    {eliminandoFoto ? "Eliminando..." : "Eliminar"}

                  </button>

                )}

              </div>

            </div>

            <input
              ref={inputFotoRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={subirFoto}
              hidden
            />

          </div>

          <div className="perfil-separador" />

          {/* FORMULARIO PERSONAL */}

          <form onSubmit={guardarPerfil}>

            <div className="perfil-formulario-grid">

              <div className="perfil-campo">

                <label htmlFor="perfil-nombre">
                  Nombre
                </label>

                <input
                  id="perfil-nombre"
                  type="text"
                  value={nombre}
                  onChange={(evento) => setNombre(evento.target.value)}
                  placeholder="Escribe tu nombre"
                  maxLength={150}
                  required
                />

              </div>

              <div className="perfil-campo">

                <label htmlFor="perfil-apellido">
                  Apellido
                </label>

                <input
                  id="perfil-apellido"
                  type="text"
                  value={apellido}
                  onChange={(evento) => setApellido(evento.target.value)}
                  placeholder="Escribe tu apellido"
                  maxLength={150}
                  required
                />

              </div>

              <div className="perfil-campo perfil-campo-completo">

                <label htmlFor="perfil-correo">
                  Correo institucional
                </label>

                <div className="perfil-input-icono">

                  <Mail size={17} />

                  <input
                    id="perfil-correo"
                    type="email"
                    value={perfil.correo || ""}
                    disabled
                  />

                  <span className="perfil-no-editable">
                    No editable
                  </span>

                </div>

                <small>
                  El correo institucional está protegido y no puede modificarse desde aquí.
                </small>

              </div>

            </div>

            <div className="perfil-formulario-footer">

              <button
                type="submit"
                className="perfil-boton-guardar"
                disabled={guardando}
              >

                {guardando ? (
                  <span className="perfil-spinner" aria-hidden="true" />
                ) : (
                  <Save size={17} />
                )}

                {guardando ? "Guardando..." : "Guardar cambios"}

              </button>

            </div>

          </form>

        </section>

        {/* DATOS DE LA CUENTA */}

        <section className="perfil-seccion perfil-seccion-cuenta">

          <div className="perfil-seccion-titulo">

            <div className="perfil-titulo-icono perfil-titulo-icono-verde">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h2>Datos de la cuenta</h2>
              <p>Información de tu acceso al panel administrativo.</p>
            </div>

          </div>

          <div className="perfil-datos-grid">

            <div className="perfil-dato">
              <span>Nombre de usuario</span>
              <strong>{nombreCompleto || "No disponible"}</strong>
            </div>

            <div className="perfil-dato">

              <span>Rol asignado</span>

              <strong className="perfil-rol">
                <ShieldCheck size={15} />
                {rol}
              </strong>

            </div>

            <div className="perfil-dato">

              <span>Estado de la cuenta</span>

              <strong
                className={`perfil-estado ${
                  perfil.estado === "activo" ? "activo" : "inactivo"
                }`}
              >
                <span />
                {estado}
              </strong>

            </div>

            <div className="perfil-dato">

              <span>Miembro desde</span>

              <strong>
                <CalendarDays size={15} />
                {fechaCreacion}
              </strong>

            </div>

          </div>

        </section>

        {/* SEGURIDAD */}

        <section className="perfil-seccion perfil-seccion-seguridad">

          <div className="perfil-seccion-titulo">

            <div className="perfil-titulo-icono perfil-titulo-icono-azul">
              <LockKeyhole size={20} />
            </div>

            <div>
              <h2>Seguridad de la cuenta</h2>
              <p>Actualiza tu contraseña para mantener protegida tu cuenta.</p>
            </div>

          </div>

          <form onSubmit={guardarPassword}>

            <div className="perfil-formulario-grid">

              {/* CONTRASEÑA ACTUAL */}

              <div className="perfil-campo perfil-campo-completo">

                <label htmlFor="password-actual">
                  Contraseña actual
                </label>

                <div className="perfil-input-icono">

                  <input
                    id="password-actual"
                    type={mostrarActual ? "text" : "password"}
                    value={passwordActual}
                    onChange={(evento) => setPasswordActual(evento.target.value)}
                    placeholder="Ingresa tu contraseña actual"
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    onClick={() => setMostrarActual(!mostrarActual)}
                    aria-label="Mostrar u ocultar contraseña actual"
                  >
                    {mostrarActual ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* NUEVA CONTRASEÑA */}

              <div className="perfil-campo">

                <label htmlFor="password-nueva">
                  Nueva contraseña
                </label>

                <div className="perfil-input-icono">

                  <input
                    id="password-nueva"
                    type={mostrarNueva ? "text" : "password"}
                    value={passwordNueva}
                    onChange={(evento) => setPasswordNueva(evento.target.value)}
                    placeholder="Mínimo 12 caracteres"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    onClick={() => setMostrarNueva(!mostrarNueva)}
                    aria-label="Mostrar u ocultar nueva contraseña"
                  >
                    {mostrarNueva ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* CONFIRMAR CONTRASEÑA */}

              <div className="perfil-campo">

                <label htmlFor="password-confirmar">
                  Confirmar contraseña
                </label>

                <div className="perfil-input-icono">

                  <input
                    id="password-confirmar"
                    type={mostrarConfirmacion ? "text" : "password"}
                    value={confirmarPassword}
                    onChange={(evento) => setConfirmarPassword(evento.target.value)}
                    placeholder="Repite la nueva contraseña"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    onClick={() => setMostrarConfirmacion(!mostrarConfirmacion)}
                    aria-label="Mostrar u ocultar confirmación"
                  >
                    {mostrarConfirmacion ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

            </div>

            <div className="perfil-ayuda-password">

              <LockKeyhole size={16} />

              Tu nueva contraseña debe tener al menos 12 caracteres.

            </div>

            <div className="perfil-formulario-footer">

              <button
                type="submit"
                className="perfil-boton-password"
                disabled={cambiandoPassword}
              >

                {cambiandoPassword ? (
                  <span className="perfil-spinner" aria-hidden="true" />
                ) : (
                  <LockKeyhole size={17} />
                )}

                {cambiandoPassword
                  ? "Actualizando..."
                  : "Cambiar contraseña"}

              </button>

            </div>

          </form>

        </section>

      </div>

    </div>

  );

}

export default Perfil;
