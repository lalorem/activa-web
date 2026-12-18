import { useState } from "react";

import {
  Menu,
  Plus,
  Pencil,
  Trash2,
  GripVertical,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Save,
  X,
  ChevronDown,
  ChevronRight,
  Folder,
  FolderPlus,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

import "./Navegacion.css";

/* =========================================================
   ESTRUCTURA INICIAL DEL NAVBAR ACTIVA
========================================================= */

const elementosIniciales = [
  {
    id: 1,
    nombre: "Inicio",
    url: "/",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 1,
  },
  {
    id: 2,
    nombre: "Quiénes somos",
    url: "/quienes-somos",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 2,
  },
  {
    id: 3,
    nombre: "Quiénes somos",
    url: "/quienes-somos",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 1,
  },
  {
    id: 4,
    nombre: "Calendario de actividades y eventos",
    url: "/calendario",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 2,
  },
  {
    id: 5,
    nombre: "Directorio institucional",
    url: "/directorio-institucional",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 3,
  },
  {
    id: 6,
    nombre: "Noticias ACTIVA",
    url: "/noticias",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 4,
  },
  {
    id: 7,
    nombre: "Líneas de acción",
    url: "/lineas-de-accion",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 5,
  },
  {
    id: 8,
    nombre: "Organigrama",
    url: "/organigrama",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 6,
  },
  {
    id: 9,
    nombre: "Misión",
    url: "/mision",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 7,
  },
  {
    id: 10,
    nombre: "Visión",
    url: "/vision",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 8,
  },
  {
    id: 11,
    nombre: "Deberes y políticas",
    url: "/deberes-y-politicas",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 9,
  },
  {
    id: 12,
    nombre: "Publicación de hojas de vida",
    url: "/publicacion-hojas-de-vida",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 2,
    orden: 10,
  },
  {
    id: 13,
    nombre: "Transparencia",
    url: "/transparencia",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 3,
  },
  {
    id: 14,
    nombre: "Transparencia",
    url: "/transparencia",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 13,
    orden: 1,
  },
  {
    id: 15,
    nombre: "Oficina de control interno",
    url: "/oficina-control-interno",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 13,
    orden: 2,
  },
  {
    id: 16,
    nombre: "Certificados de accesibilidad",
    url: "/certificados-accesibilidad",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 13,
    orden: 3,
  },
  {
    id: 17,
    nombre: "Participa",
    url: "/participa",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 4,
  },
  {
    id: 18,
    nombre: "Descripción general",
    url: "/participa",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 1,
  },
  {
    id: 19,
    nombre: "Rendición de cuentas",
    url: "/rendicion-de-cuentas",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 2,
  },
  {
    id: 20,
    nombre: "Canales de atención",
    url: "/canales-de-atencion",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 3,
  },
  {
    id: 21,
    nombre: "Servicio al público",
    url: "/servicio-al-publico",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 4,
  },
  {
    id: 22,
    nombre: "Normas",
    url: "/normas",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 5,
  },
  {
    id: 23,
    nombre: "Formulario y protocolos de atención",
    url: "/formulario-protocolos-atencion",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 6,
  },
  {
    id: 24,
    nombre: "Procedimientos para la toma de decisiones",
    url: "/procedimientos-toma-decisiones",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 7,
  },
  {
    id: 25,
    nombre: "Entes y autoridades que nos vigilan",
    url: "/entes-y-autoridades",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 17,
    orden: 8,
  },
  {
    id: 26,
    nombre: "Contratación",
    url: "/contratacion",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 5,
  },
  {
    id: 27,
    nombre: "Contratación",
    url: "/contratacion",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 26,
    orden: 1,
  },
  {
    id: 28,
    nombre: "Proveedores",
    url: "/proveedores",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 26,
    orden: 2,
  },
  {
    id: 29,
    nombre: "Tutoriales y accesos",
    url: "/tutoriales-y-accesos",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 26,
    orden: 3,
  },
  {
    id: 30,
    nombre: "Unidades de negocio",
    url: "/unidades-negocio",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 6,
  },
  {
    id: 31,
    nombre: "Operación logística integral",
    url: "/operacion-logistica-integral",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 1,
  },
  {
    id: 32,
    nombre: "Eventos propios",
    url: "/eventos-propios",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 2,
  },
  {
    id: 33,
    nombre: "Administración de parques",
    url: "/administracion-de-parques",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 3,
  },
  {
    id: 34,
    nombre: "Parques activos",
    url: "/parques-activos",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 4,
  },
  {
    id: 35,
    nombre: "CAFestival",
    url: "/cafestival",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 5,
  },
  {
    id: 36,
    nombre: "Galería de eventos",
    url: "/galeria-eventos",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 6,
  },
  {
    id: 37,
    nombre: "Portafolio",
    url: "/portafolio",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: 30,
    orden: 7,
  },
  {
    id: 38,
    nombre: "PQRSDF",
    url: "/pqrsdf",
    tipo: "Interno",
    activo: true,
    nuevaPestana: false,
    padreId: null,
    orden: 7,
  },
];

const formularioVacio = {
  nombre: "",
  url: "",
  tipo: "Interno",
  nuevaPestana: false,
  nivel: "submenu",
  padreId: "",
};

/* =========================================================
   COMPONENTE
========================================================= */

function Navegacion() {
  const [elementos, setElementos] = useState(elementosIniciales);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [editando, setEditando] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [menuExpandido, setMenuExpandido] = useState(
    elementosIniciales
      .filter((item) => item.padreId === null)
      .map((item) => item.id),
  );

  const principales = elementos
    .filter((item) => item.padreId === null)
    .sort((a, b) => a.orden - b.orden);

  const submenusDe = (padreId) =>
    elementos
      .filter((item) => item.padreId === padreId)
      .sort((a, b) => a.orden - b.orden);

  const totalSubmenus = elementos.filter(
    (item) => item.padreId !== null,
  ).length;

  /* =======================================================
     FORMULARIO
  ======================================================= */

  const abrirNuevo = (nivel = "submenu", padreId = "") => {
    setFormulario({
      ...formularioVacio,
      nivel,
      padreId: padreId ? String(padreId) : "",
    });

    setEditando(null);
    setMostrarFormulario(true);
  };

  const abrirEdicion = (elemento) => {
    setFormulario({
      nombre: elemento.nombre,
      url: elemento.url,
      tipo: elemento.tipo,
      nuevaPestana: elemento.nuevaPestana,
      nivel: elemento.padreId === null ? "principal" : "submenu",
      padreId: elemento.padreId === null ? "" : String(elemento.padreId),
    });

    setEditando(elemento.id);
    setMostrarFormulario(true);
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setEditando(null);
    setFormulario(formularioVacio);
  };

  const actualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  const guardarElemento = (e) => {
    e.preventDefault();

    if (!formulario.nombre.trim() || !formulario.url.trim()) {
      return;
    }

    const esPrincipal = formulario.nivel === "principal";
    const nuevoPadreId = esPrincipal ? null : Number(formulario.padreId);

    if (!esPrincipal && !nuevoPadreId) {
      alert("Selecciona el menú principal al que pertenece.");
      return;
    }

    if (editando !== null) {
      const elementoActual = elementos.find((item) => item.id === editando);

      if (
        elementoActual.padreId === null &&
        nuevoPadreId !== null &&
        elementos.some((item) => item.padreId === elementoActual.id)
      ) {
        alert("Primero debes mover o eliminar los submenús de esta sección.");
        return;
      }

      if (nuevoPadreId === editando) {
        alert("Un elemento no puede ser su propio menú principal.");
        return;
      }

      const cambioDeNivel = elementoActual.padreId !== nuevoPadreId;

      setElementos((anterior) =>
        anterior.map((item) => {
          if (item.id !== editando) return item;

          return {
            ...item,
            ...formulario,
            nombre: formulario.nombre.trim(),
            url: formulario.url.trim(),
            padreId: nuevoPadreId,
            orden: cambioDeNivel
              ? anterior.filter((otro) => otro.padreId === nuevoPadreId)
                  .length + 1
              : item.orden,
          };
        }),
      );
    } else {
      const nuevoElemento = {
        id: Date.now(),
        nombre: formulario.nombre.trim(),
        url: formulario.url.trim(),
        tipo: formulario.tipo,
        nuevaPestana: formulario.nuevaPestana,
        activo: true,
        padreId: nuevoPadreId,
        orden:
          elementos.filter((item) => item.padreId === nuevoPadreId).length + 1,
      };

      setElementos((anterior) => [...anterior, nuevoElemento]);
    }

    if (nuevoPadreId !== null) {
      setMenuExpandido((anterior) =>
        anterior.includes(nuevoPadreId)
          ? anterior
          : [...anterior, nuevoPadreId],
      );
    }

    cerrarFormulario();
  };

  /* =======================================================
     VISIBILIDAD Y ELIMINACIÓN
  ======================================================= */

  const cambiarEstado = (id) => {
    setElementos((anterior) =>
      anterior.map((item) =>
        item.id === id ? { ...item, activo: !item.activo } : item,
      ),
    );
  };

  const eliminarElemento = (elemento) => {
    const esPrincipal = elemento.padreId === null;

    const mensaje = esPrincipal
      ? `¿Deseas eliminar "${elemento.nombre}" y todos sus submenús?`
      : `¿Deseas eliminar "${elemento.nombre}"?`;

    if (!window.confirm(mensaje)) return;

    setElementos((anterior) =>
      anterior.filter(
        (item) =>
          item.id !== elemento.id &&
          (!esPrincipal || item.padreId !== elemento.id),
      ),
    );
  };

  /* =======================================================
     ORDENAMIENTO
  ======================================================= */

  const moverElemento = (elemento, direccion) => {
    const hermanos = elementos
      .filter((item) => item.padreId === elemento.padreId)
      .sort((a, b) => a.orden - b.orden);

    const indice = hermanos.findIndex((item) => item.id === elemento.id);

    const nuevoIndice = indice + direccion;

    if (nuevoIndice < 0 || nuevoIndice >= hermanos.length) {
      return;
    }

    const nuevoOrden = [...hermanos];

    [nuevoOrden[indice], nuevoOrden[nuevoIndice]] = [
      nuevoOrden[nuevoIndice],
      nuevoOrden[indice],
    ];

    setElementos((anterior) =>
      anterior.map((item) => {
        const posicion = nuevoOrden.findIndex((otro) => otro.id === item.id);

        return posicion !== -1 ? { ...item, orden: posicion + 1 } : item;
      }),
    );
  };

  const alternarExpandido = (id) => {
    setMenuExpandido((anterior) =>
      anterior.includes(id)
        ? anterior.filter((item) => item !== id)
        : [...anterior, id],
    );
  };

  /* =======================================================
     TARJETA DE ELEMENTO
  ======================================================= */

  const renderElemento = (item, indice, esSubmenu = false) => {
    const cantidadHijos = submenusDe(item.id).length;
    const expandido = menuExpandido.includes(item.id);

    return (
      <div
        className={`navegacion-node ${
          esSubmenu ? "navegacion-node-child" : ""
        }`}
        key={item.id}
      >
        <article
          className={`navegacion-item ${
            !item.activo ? "navegacion-item-hidden" : ""
          }`}
        >
          <div className="navegacion-order">
            <GripVertical size={18} />

            <div className="order-buttons">
              <button
                type="button"
                onClick={() => moverElemento(item, -1)}
                disabled={indice === 0}
                aria-label="Mover hacia arriba"
              >
                <ArrowUp size={13} />
              </button>

              <button
                type="button"
                onClick={() => moverElemento(item, 1)}
                disabled={
                  indice ===
                  elementos.filter((otro) => otro.padreId === item.padreId)
                    .length -
                    1
                }
                aria-label="Mover hacia abajo"
              >
                <ArrowDown size={13} />
              </button>
            </div>
          </div>

          {!esSubmenu && (
            <button
              type="button"
              className="navegacion-expand"
              onClick={() => alternarExpandido(item.id)}
              aria-label="Mostrar u ocultar submenús"
            >
              {expandido ? (
                <ChevronDown size={19} />
              ) : (
                <ChevronRight size={19} />
              )}
            </button>
          )}

          <div className="navegacion-item-main">
            <div className="navegacion-item-icon">
              {esSubmenu ? <Menu size={17} /> : <Folder size={19} />}
            </div>

            <div className="navegacion-item-text">
              <strong>{item.nombre}</strong>
              <span>{item.url}</span>
              {!esSubmenu && (
                <small>
                  {cantidadHijos} submenú
                  {cantidadHijos === 1 ? "" : "s"}
                </small>
              )}
            </div>
          </div>

          <div className="navegacion-item-type">
            <span
              className={
                item.tipo === "Externo" ? "tipo-externo" : "tipo-interno"
              }
            >
              {item.tipo === "Externo" ? (
                <ExternalLink size={13} />
              ) : (
                <Globe size={13} />
              )}
              {item.tipo}
            </span>
          </div>

          <div className="navegacion-item-status">
            <span className={item.activo ? "status-active" : "status-inactive"}>
              <i />
              {item.activo ? "Visible" : "Oculto"}
            </span>
          </div>

          <div className="navegacion-item-actions">
            {!esSubmenu && (
              <button
                type="button"
                className="action-add-child"
                onClick={() => abrirNuevo("submenu", item.id)}
                title="Agregar submenú"
              >
                <FolderPlus size={16} />
              </button>
            )}

            <button
              type="button"
              className="action-edit"
              onClick={() => abrirEdicion(item)}
              title="Editar"
            >
              <Pencil size={16} />
            </button>

            <button
              type="button"
              className="action-visibility"
              onClick={() => cambiarEstado(item.id)}
              title={item.activo ? "Ocultar" : "Mostrar"}
            >
              {item.activo ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>

            <button
              type="button"
              className="action-delete"
              onClick={() => eliminarElemento(item)}
              title="Eliminar"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </article>

        {!esSubmenu && expandido && (
          <div className="navegacion-children">
            {submenusDe(item.id).length > 0 ? (
              submenusDe(item.id).map((hijo, posicion) =>
                renderElemento(hijo, posicion, true),
              )
            ) : (
              <div className="navegacion-no-children">
                Este menú todavía no tiene submenús.
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  /* =======================================================
     VISTA PREVIA
  ======================================================= */

  const principalesVisibles = principales.filter((item) => item.activo);

  return (
    <div className="navegacion-page">
      {/* ENCABEZADO */}

      <section className="navegacion-hero">
        <div className="navegacion-hero-icon">
          <Menu size={28} />
        </div>

        <div>
          <span>PERSONALIZACIÓN DEL SITIO</span>
          <h1>Menú de navegación</h1>
          <p>
            Administra los menús principales y sus submenús en la página web
            ACTIVA.
          </p>
        </div>

        <button
          className="navegacion-add-button"
          onClick={() => abrirNuevo("principal")}
        >
          <Plus size={18} />
          Agregar menú principal
        </button>
      </section>

      {/* INFORMACIÓN */}

      <section className="navegacion-info">
        <div className="navegacion-info-icon">
          <Globe size={22} />
        </div>

        <div>
          <strong>Una navegación organizada y flexible</strong>
          <p>
            Puedes administrar las secciones principales, agregar submenús y
            registrar páginas externas creadas en proyectos independientes.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}

      <section className="navegacion-content">
        <div className="navegacion-content-heading">
          <div>
            <span>ESTRUCTURA ACTUAL</span>
            <h2>Menús y submenús</h2>
            <p>
              Organiza las opciones que aparecerán en el menú principal del
              sitio.
            </p>
          </div>

          <div className="navegacion-counters">
            <div className="navegacion-counter">
              <strong>{principales.length}</strong>
              <span>Menús principales</span>
            </div>

            <div className="navegacion-counter">
              <strong>{totalSubmenus}</strong>
              <span>Submenús</span>
            </div>
          </div>
        </div>

        <div className="navegacion-list">
          {principales.map((item, indice) => renderElemento(item, indice))}
        </div>
      </section>

      {/* PREVISUALIZACIÓN */}

      <section className="navegacion-preview">
        <div className="preview-heading">
          <div>
            <span>VISTA PREVIA</span>
            <h2>Así se organizaría tu navbar</h2>
          </div>

          <span className="preview-label">
            <Eye size={14} />
            Vista de demostración
          </span>
        </div>

        <div className="preview-browser">
          <div className="preview-browser-top">
            <span />
            <span />
            <span />
            <small>activa.com.co</small>
          </div>

          <div className="preview-navbar">
            <strong className="preview-logo">ACTIVA</strong>

            <nav>
              {principalesVisibles.map((item) => {
                const hijos = submenusDe(item.id).filter((hijo) => hijo.activo);

                return (
                  <div className="preview-nav-item" key={item.id}>
                    <span>
                      {item.nombre}
                      {hijos.length > 0 && <ChevronDown size={12} />}
                    </span>

                    {hijos.length > 0 && (
                      <div className="preview-dropdown">
                        {hijos.map((hijo) => (
                          <small key={hijo.id}>{hijo.nombre}</small>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
      </section>

      {/* MODAL */}

      {mostrarFormulario && (
        <div className="navegacion-modal-overlay" onClick={cerrarFormulario}>
          <section
            className="navegacion-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="navegacion-modal-heading">
              <div>
                <span>CONFIGURAR NAVEGACIÓN</span>
                <h2>
                  {editando !== null
                    ? "Editar elemento"
                    : "Nuevo elemento del menú"}
                </h2>
              </div>

              <button type="button" onClick={cerrarFormulario}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={guardarElemento}>
              <label>
                Tipo de elemento
                <select
                  value={formulario.nivel}
                  onChange={(e) => actualizarCampo("nivel", e.target.value)}
                >
                  <option value="principal">Menú principal</option>
                  <option value="submenu">Submenú</option>
                </select>
              </label>

              {formulario.nivel === "submenu" && (
                <label>
                  Pertenece al menú principal
                  <select
                    value={formulario.padreId}
                    onChange={(e) => actualizarCampo("padreId", e.target.value)}
                    required
                  >
                    <option value="">Selecciona un menú principal</option>

                    {principales
                      .filter((item) => item.id !== editando)
                      .map((item) => (
                        <option value={item.id} key={item.id}>
                          {item.nombre}
                        </option>
                      ))}
                  </select>
                </label>
              )}

              <label>
                Nombre que aparecerá en el navbar
                <input
                  value={formulario.nombre}
                  onChange={(e) => actualizarCampo("nombre", e.target.value)}
                  placeholder="Ej. Parques Activos"
                  required
                />
              </label>

              <label>
                Tipo de página
                <select
                  value={formulario.tipo}
                  onChange={(e) => actualizarCampo("tipo", e.target.value)}
                >
                  <option value="Interno">Página interna de ACTIVA</option>
                  <option value="Externo">
                    Página externa / proyecto independiente
                  </option>
                </select>
              </label>

              <label>
                URL o dirección de la página
                <input
                  value={formulario.url}
                  onChange={(e) => actualizarCampo("url", e.target.value)}
                  placeholder={
                    formulario.tipo === "Externo"
                      ? "https://usuario.github.io/proyecto/"
                      : "/nombre-de-la-pagina"
                  }
                  required
                />
                <small>
                  Para páginas independientes, utiliza la dirección pública
                  donde se puede visitar el proyecto.
                </small>
              </label>

              <label className="navegacion-checkbox">
                <input
                  type="checkbox"
                  checked={formulario.nuevaPestana}
                  onChange={(e) =>
                    actualizarCampo("nuevaPestana", e.target.checked)
                  }
                />
                Abrir el enlace en una pestaña nueva
              </label>

              <div className="navegacion-modal-actions">
                <button
                  type="button"
                  className="modal-cancel"
                  onClick={cerrarFormulario}
                >
                  Cancelar
                </button>

                <button type="submit" className="modal-save">
                  <Save size={17} />
                  Guardar elemento
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

export default Navegacion;
