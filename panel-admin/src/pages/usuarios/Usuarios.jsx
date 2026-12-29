
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Search,
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Power,
  X,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";

import {
  obtenerUsuarios,
  crearUsuario,
  editarUsuario,
  cambiarEstadoUsuario,
  eliminarUsuario,
} from "../../services/usuarios";

import { obtenerUsuarioGuardado } from "../../services/auth";
import "../../css/usuarios.css";

const FORMULARIO_INICIAL = {
  nombre: "",
  correo: "",
  password: "",
  rol: "editor",
  estado: "activo",
};

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [filtroRol, setFiltroRol] = useState("todos");
  const [filtroEstado, setFiltroEstado] = useState("todos");

  const [modalAbierto, setModalAbierto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [guardando, setGuardando] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const [pagina, setPagina] = useState(1);
  const usuariosPorPagina = 5;

  const usuarioActual = obtenerUsuarioGuardado();

  // =====================================================
  // CONSULTAR USUARIOS
  // =====================================================

  const cargarUsuarios = useCallback(async () => {
    setCargando(true);
    setError("");

    try {
      const datos = await obtenerUsuarios();
      setUsuarios(Array.isArray(datos) ? datos : []);
    } catch (err) {
      setError(err.message || "No fue posible cargar los usuarios.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  // =====================================================
  // ESTADÍSTICAS
  // =====================================================

  const estadisticas = useMemo(() => ({
    total: usuarios.length,
    activos: usuarios.filter((u) => u.estado === "activo").length,
    inactivos: usuarios.filter((u) => u.estado === "inactivo").length,
    administradores: usuarios.filter(
      (u) => u.rol === "administrativo"
    ).length,
  }), [usuarios]);

  // =====================================================
  // BUSCADOR Y FILTROS
  // =====================================================

  const usuariosFiltrados = useMemo(() => {
    return usuarios.filter((usuario) => {
      const termino = busqueda.trim().toLowerCase();

      const coincideBusqueda =
        usuario.nombre?.toLowerCase().includes(termino) ||
        usuario.correo?.toLowerCase().includes(termino);

      const coincideRol =
        filtroRol === "todos" || usuario.rol === filtroRol;

      const coincideEstado =
        filtroEstado === "todos" || usuario.estado === filtroEstado;

      return coincideBusqueda && coincideRol && coincideEstado;
    });
  }, [usuarios, busqueda, filtroRol, filtroEstado]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(usuariosFiltrados.length / usuariosPorPagina)
  );

  const usuariosVisibles = usuariosFiltrados.slice(
    (pagina - 1) * usuariosPorPagina,
    pagina * usuariosPorPagina
  );

  useEffect(() => {
    setPagina(1);
  }, [busqueda, filtroRol, filtroEstado]);

  // =====================================================
  // ABRIR MODAL
  // =====================================================

  function abrirCrear() {
    setUsuarioEditando(null);
    setFormulario(FORMULARIO_INICIAL);
    setMostrarPassword(false);
    setError("");
    setModalAbierto(true);
  }

  function abrirEditar(usuario) {
    setUsuarioEditando(usuario);
    setFormulario({
      nombre: usuario.nombre || "",
      correo: usuario.correo || "",
      password: "",
      rol: usuario.rol || "editor",
      estado: usuario.estado || "activo",
    });
    setError("");
    setModalAbierto(true);
  }

  function cerrarModal() {
    if (guardando) return;

    setModalAbierto(false);
    setUsuarioEditando(null);
    setFormulario(FORMULARIO_INICIAL);
    setError("");
  }

  function actualizarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }));
  }

  // =====================================================
  // GUARDAR USUARIO
  // =====================================================

  async function manejarGuardar(evento) {
    evento.preventDefault();
    setError("");
    setMensaje("");

    const nombre = formulario.nombre.trim();
    const correo = formulario.correo.trim().toLowerCase();

    if (nombre.length < 2) {
      setError("El nombre debe tener al menos 2 caracteres.");
      return;
    }

    if (!/^[^\s@]+@activa\.com\.co$/i.test(correo)) {
      setError("Debes ingresar un correo institucional @activa.com.co.");
      return;
    }

    if (!usuarioEditando && formulario.password.length < 12) {
      setError("La contraseña debe tener al menos 12 caracteres.");
      return;
    }

    const datos = {
      nombre,
      correo,
      rol: formulario.rol,
    };

    setGuardando(true);

    try {
      if (usuarioEditando) {
        await editarUsuario(usuarioEditando.id, datos);
        setMensaje("Usuario actualizado correctamente.");
      } else {
        await crearUsuario({
          ...datos,
          password: formulario.password,
          estado: formulario.estado,
        });
        setMensaje("Usuario creado correctamente.");
      }

      setModalAbierto(false);
      setUsuarioEditando(null);
      setFormulario(FORMULARIO_INICIAL);

      await cargarUsuarios();
    } catch (err) {
      setError(err.message || "No fue posible guardar el usuario.");
    } finally {
      setGuardando(false);
    }
  }

  // =====================================================
  // CAMBIAR ESTADO
  // =====================================================

  async function manejarEstado(usuario) {
    const nuevoEstado =
      usuario.estado === "activo" ? "inactivo" : "activo";

    const accion =
      nuevoEstado === "activo" ? "activar" : "desactivar";

    if (!window.confirm(`¿Deseas ${accion} a ${usuario.nombre}?`)) {
      return;
    }

    setError("");
    setMensaje("");

    try {
      await cambiarEstadoUsuario(usuario.id, nuevoEstado);
      setMensaje(`Usuario ${nuevoEstado === "activo" ? "activado" : "desactivado"} correctamente.`);
      await cargarUsuarios();
    } catch (err) {
      setError(err.message || "No fue posible cambiar el estado.");
    }
  }

  // =====================================================
  // ELIMINAR USUARIO
  // =====================================================

  async function manejarEliminar(usuario) {
    if (!window.confirm(
      `¿Estás segura de eliminar a ${usuario.nombre}? Esta acción no se puede deshacer.`
    )) {
      return;
    }

    setError("");
    setMensaje("");

    try {
      await eliminarUsuario(usuario.id);
      setMensaje("Usuario eliminado correctamente.");
      await cargarUsuarios();
    } catch (err) {
      setError(err.message || "No fue posible eliminar el usuario.");
    }
  }

  // =====================================================
  // FORMATO DE FECHA
  // =====================================================

  function formatearFecha(fecha) {
    if (!fecha) return "—";

    const fechaValida = new Date(fecha);

    if (Number.isNaN(fechaValida.getTime())) return "—";

    return fechaValida.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  // =====================================================
  // SEGURIDAD VISUAL
  // =====================================================

  if (usuarioActual?.rol !== "administrativo") {
    return (
      <div className="usuarios-sin-permiso">
        <ShieldCheck size={42} />
        <h2>Acceso restringido</h2>
        <p>Solo los usuarios administrativos pueden gestionar cuentas.</p>
      </div>
    );
  }

  return (
    <section className="usuarios-page">

      {/* ENCABEZADO */}

      <header className="usuarios-header">
        <div>
          <span className="usuarios-eyebrow">ADMINISTRACIÓN ACTIVA</span>
          <h1>Gestión de usuarios</h1>
          <p>Administra las cuentas, roles y estados de acceso.</p>
        </div>

        <button
          className="usuarios-btn-primary"
          type="button"
          onClick={abrirCrear}
        >
          <Plus size={18} />
          Nuevo usuario
        </button>
      </header>

      {/* MENSAJES */}

      {error && !modalAbierto && (
        <div className="usuarios-alert error">
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {mensaje && (
        <div className="usuarios-alert success">
          <span>{mensaje}</span>
          <button type="button" onClick={() => setMensaje("")}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* TARJETAS ESTADÍSTICAS */}

      <div className="usuarios-stats">

        <article className="usuarios-stat-card">
          <div className="usuarios-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <span>Total de usuarios</span>
            <strong>{estadisticas.total}</strong>
            <small>Registrados en ACTIVA</small>
          </div>
        </article>

        <article className="usuarios-stat-card">
          <div className="usuarios-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <span>Usuarios activos</span>
            <strong>{estadisticas.activos}</strong>
            <small>Cuentas habilitadas</small>
          </div>
        </article>

        <article className="usuarios-stat-card">
          <div className="usuarios-stat-icon gray">
            <UserX size={21} />
          </div>
          <div>
            <span>Usuarios inactivos</span>
            <strong>{estadisticas.inactivos}</strong>
            <small>Cuentas deshabilitadas</small>
          </div>
        </article>

        <article className="usuarios-stat-card">
          <div className="usuarios-stat-icon purple">
            <ShieldCheck size={21} />
          </div>
          <div>
            <span>Administradores</span>
            <strong>{estadisticas.administradores}</strong>
            <small>Con acceso administrativo</small>
          </div>
        </article>

      </div>

      {/* TABLA */}

      <div className="usuarios-table-card">

        <div className="usuarios-toolbar">

          <div className="usuarios-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Buscar por nombre o correo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div className="usuarios-filters">

            <label>
              <span className="sr-only">Filtrar por rol</span>
              <select
                value={filtroRol}
                onChange={(e) => setFiltroRol(e.target.value)}
              >
                <option value="todos">Todos los roles</option>
                <option value="administrativo">Administrativo</option>
                <option value="editor">Editor</option>
              </select>
            </label>

            <label>
              <span className="sr-only">Filtrar por estado</span>
              <select
                value={filtroEstado}
                onChange={(e) => setFiltroEstado(e.target.value)}
              >
                <option value="todos">Todos los estados</option>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </label>

            <button
              type="button"
              className="usuarios-refresh"
              onClick={cargarUsuarios}
              title="Actualizar usuarios"
            >
              <RefreshCw size={17} />
            </button>

          </div>

        </div>

        <div className="usuarios-table-scroll">
          <table className="usuarios-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Correo electrónico</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Fecha de registro</th>
                <th className="actions-heading">Acciones</th>
              </tr>
            </thead>

            <tbody>

              {cargando ? (
                <tr>
                  <td colSpan="6" className="usuarios-empty">
                    <RefreshCw className="usuarios-spinner" size={22} />
                    <span>Cargando usuarios...</span>
                  </td>
                </tr>
              ) : usuariosVisibles.length === 0 ? (
                <tr>
                  <td colSpan="6" className="usuarios-empty">
                    <Users size={30} />
                    <span>No se encontraron usuarios.</span>
                  </td>
                </tr>
              ) : (
                usuariosVisibles.map((usuario) => (
                  <tr key={usuario.id}>

                    <td>
                      <div className="usuarios-user-cell">
                        <div className="usuarios-avatar">
                          {usuario.nombre?.trim().charAt(0).toUpperCase() || "U"}
                        </div>
                        <strong>{usuario.nombre}</strong>
                      </div>
                    </td>

                    <td className="usuarios-email">
                      {usuario.correo}
                    </td>

                    <td>
                      <span className={`usuarios-role ${usuario.rol}`}>
                        {usuario.rol === "administrativo"
                          ? "Administrativo"
                          : "Editor"}
                      </span>
                    </td>

                    <td>
                      <span className={`usuarios-status ${usuario.estado}`}>
                        <span />
                        {usuario.estado === "activo" ? "Activo" : "Inactivo"}
                      </span>
                    </td>

                    <td className="usuarios-date">
                      {formatearFecha(usuario.creado_en)}
                    </td>

                    <td>
                      <div className="usuarios-actions">

                        <button
                          type="button"
                          title="Editar usuario"
                          onClick={() => abrirEditar(usuario)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          title={usuario.estado === "activo" ? "Desactivar" : "Activar"}
                          onClick={() => manejarEstado(usuario)}
                        >
                          <Power size={16} />
                        </button>

                        <button
                          type="button"
                          title="Eliminar usuario"
                          className="delete"
                          onClick={() => manejarEliminar(usuario)}
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        {/* PAGINACIÓN */}

        <footer className="usuarios-pagination">

          <span>
            {usuariosFiltrados.length === 0
              ? "No hay usuarios para mostrar"
              : `Mostrando ${(pagina - 1) * usuariosPorPagina + 1}–${Math.min(
                  pagina * usuariosPorPagina,
                  usuariosFiltrados.length
                )} de ${usuariosFiltrados.length} usuarios`}
          </span>

          <div className="usuarios-page-buttons">

            <button
              type="button"
              disabled={pagina === 1}
              onClick={() => setPagina((p) => p - 1)}
              aria-label="Página anterior"
            >
              <ChevronLeft size={17} />
            </button>

            <span>{pagina} / {totalPaginas}</span>

            <button
              type="button"
              disabled={pagina === totalPaginas}
              onClick={() => setPagina((p) => p + 1)}
              aria-label="Página siguiente"
            >
              <ChevronRight size={17} />
            </button>

          </div>

        </footer>

      </div>

      {/* MODAL CREAR / EDITAR */}

      {modalAbierto && (
        <div
          className="usuarios-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) cerrarModal();
          }}
        >
          <div
            className="usuarios-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="usuarios-modal-title"
          >

            <header className="usuarios-modal-header">
              <div>
                <span className="usuarios-eyebrow">
                  ADMINISTRACIÓN ACTIVA
                </span>
                <h2 id="usuarios-modal-title">
                  {usuarioEditando ? "Editar usuario" : "Nuevo usuario"}
                </h2>
                <p>
                  {usuarioEditando
                    ? "Actualiza la información de la cuenta."
                    : "Registra una nueva cuenta institucional."}
                </p>
              </div>

              <button
                type="button"
                className="usuarios-modal-close"
                onClick={cerrarModal}
                disabled={guardando}
                aria-label="Cerrar ventana"
              >
                <X size={20} />
              </button>
            </header>

            <form onSubmit={manejarGuardar}>

              <div className="usuarios-form-group">
                <label htmlFor="usuario-nombre">Nombre completo</label>
                <input
                  id="usuario-nombre"
                  name="nombre"
                  type="text"
                  value={formulario.nombre}
                  onChange={actualizarCampo}
                  placeholder="Ej. María Pérez"
                  maxLength={150}
                  required
                />
              </div>

              <div className="usuarios-form-group">
                <label htmlFor="usuario-correo">Correo institucional</label>
                <input
                  id="usuario-correo"
                  name="correo"
                  type="email"
                  value={formulario.correo}
                  onChange={actualizarCampo}
                  placeholder="nombre@activa.com.co"
                  required
                />
                <small>Solo se permiten correos @activa.com.co.</small>
              </div>

              {!usuarioEditando && (
                <div className="usuarios-form-group">
                  <label htmlFor="usuario-password">Contraseña inicial</label>
                  <div className="usuarios-password-field">
                    <input
                      id="usuario-password"
                      name="password"
                      type={mostrarPassword ? "text" : "password"}
                      value={formulario.password}
                      onChange={actualizarCampo}
                      placeholder="Mínimo 12 caracteres"
                      minLength={12}
                      maxLength={128}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setMostrarPassword((v) => !v)}
                    >
                      {mostrarPassword ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                  <small>La contraseña se almacenará protegida con Argon2.</small>
                </div>
              )}

              <div className="usuarios-form-row">

                <div className="usuarios-form-group">
                  <label htmlFor="usuario-rol">Rol</label>
                  <select
                    id="usuario-rol"
                    name="rol"
                    value={formulario.rol}
                    onChange={actualizarCampo}
                  >
                    <option value="editor">Editor</option>
                    <option value="administrativo">Administrativo</option>
                  </select>
                </div>

                {!usuarioEditando && (
                  <div className="usuarios-form-group">
                    <label htmlFor="usuario-estado">Estado inicial</label>
                    <select
                      id="usuario-estado"
                      name="estado"
                      value={formulario.estado}
                      onChange={actualizarCampo}
                    >
                      <option value="activo">Activo</option>
                      <option value="inactivo">Inactivo</option>
                    </select>
                  </div>
                )}

              </div>

              {error && (
                <div className="usuarios-alert error">
                  {error}
                </div>
              )}

              <footer className="usuarios-modal-footer">
                <button
                  type="button"
                  className="usuarios-btn-secondary"
                  onClick={cerrarModal}
                  disabled={guardando}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="usuarios-btn-primary"
                  disabled={guardando}
                >
                  {guardando
                    ? "Guardando..."
                    : usuarioEditando
                      ? "Guardar cambios"
                      : "Crear usuario"}
                </button>
              </footer>

            </form>

          </div>
        </div>
      )}

    </section>
  );
}

export default Usuarios;
