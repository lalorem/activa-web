
import {
  FileText,
  Image,
  Users,
  Eye,
  Plus,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  Edit3,
  Newspaper,
  CalendarDays,
  Globe,
  ChevronRight,
} from "lucide-react";

import "./Dashboard.css";

const estadisticas = [
  {
    titulo: "Páginas del sitio",
    valor: "32",
    detalle: "Secciones administrables",
    icono: Globe,
    color: "azul",
  },
  {
    titulo: "Noticias publicadas",
    valor: "18",
    detalle: "Contenido visible",
    icono: Newspaper,
    color: "verde",
  },
  {
    titulo: "Archivos multimedia",
    valor: "146",
    detalle: "Imágenes y documentos",
    icono: Image,
    color: "lima",
  },
  {
    titulo: "Usuarios del panel",
    valor: "4",
    detalle: "Personas con acceso",
    icono: Users,
    color: "morado",
  },
];

const actividades = [
  {
    usuario: "Administrador",
    accion: "actualizó el contenido de",
    contenido: "Quiénes somos",
    tiempo: "Hace 15 minutos",
    icono: Edit3,
    color: "azul",
  },
  {
    usuario: "Editor",
    accion: "publicó una nueva",
    contenido: "Noticia",
    tiempo: "Hace 1 hora",
    icono: Newspaper,
    color: "verde",
  },
  {
    usuario: "Administrador",
    accion: "subió nuevos",
    contenido: "Documentos",
    tiempo: "Ayer",
    icono: FileText,
    color: "lima",
  },
];

const accesos = [
  {
    titulo: "Editar página de inicio",
    descripcion: "Actualiza encabezados, imágenes y secciones.",
    icono: Globe,
    ruta: "/inicio",
    color: "azul",
  },
  {
    titulo: "Administrar noticias",
    descripcion: "Crea, edita y publica noticias.",
    icono: Newspaper,
    ruta: "/noticias",
    color: "verde",
  },
  {
    titulo: "Gestionar archivos",
    descripcion: "Organiza imágenes y documentos.",
    icono: Image,
    ruta: "/galeria",
    color: "lima",
  },
  {
    titulo: "Administrar usuarios",
    descripcion: "Gestiona accesos y permisos.",
    icono: Users,
    ruta: "/usuarios",
    color: "morado",
  },
];

function Dashboard() {
  return (
    <div className="dashboard-page">

      {/* BIENVENIDA */}
      <section className="dashboard-welcome">
        <div className="welcome-content">
          <span className="welcome-label">
            <span className="welcome-dot" />
            CENTRO DE ADMINISTRACIÓN
          </span>

          <h1>
            ¡Bienvenido al panel <span>ACTIVA!</span>
          </h1>

          <p>
            Administra, actualiza y mantén al día el contenido
            del sitio web desde un solo lugar.
          </p>

          <div className="welcome-actions">
            <a href="/inicio" className="welcome-primary-button">
              <Edit3 size={17} />
              Editar sitio web
            </a>

            <a
              href="https://activa.com.co"
              target="_blank"
              rel="noreferrer"
              className="welcome-secondary-button"
            >
              <Eye size={17} />
              Ver página pública
            </a>
          </div>
        </div>

        <div className="welcome-decoration">
          <div className="decoration-circle circle-one" />
          <div className="decoration-circle circle-two" />
          <div className="decoration-card">
            <div className="decoration-card-icon">
              <Globe size={29} />
            </div>
            <strong>ACTIVA</strong>
            <span>Gestión digital</span>
            <div className="decoration-card-line" />
            <div className="decoration-card-line short" />
          </div>
        </div>
      </section>

      {/* ESTADÍSTICAS */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="section-eyebrow">RESUMEN GENERAL</span>
            <h2>Tu sitio en números</h2>
            <p>Un vistazo al contenido administrado desde ACTIVA.</p>
          </div>

          <span className="dashboard-update">
            <Clock3 size={14} />
            Datos de demostración
          </span>
        </div>

        <div className="dashboard-stats">
          {estadisticas.map((item) => {
            const Icon = item.icono;

            return (
              <article className="stat-card" key={item.titulo}>
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={22} />
                </div>

                <div className="stat-information">
                  <span>{item.titulo}</span>
                  <strong>{item.valor}</strong>
                  <small>{item.detalle}</small>
                </div>

                <ArrowUpRight className="stat-arrow" size={19} />
              </article>
            );
          })}
        </div>
      </section>

      {/* ACCESOS Y ACTIVIDAD */}
      <section className="dashboard-bottom-grid">

        <div className="dashboard-panel quick-access-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">HERRAMIENTAS</span>
              <h2>Accesos rápidos</h2>
            </div>

            <span className="panel-heading-icon">
              <Plus size={19} />
            </span>
          </div>

          <div className="quick-access-list">
            {accesos.map((item) => {
              const Icon = item.icono;

              return (
                <a
                  href={item.ruta}
                  className="quick-access-item"
                  key={item.titulo}
                >
                  <div className={`quick-access-icon ${item.color}`}>
                    <Icon size={21} />
                  </div>

                  <div className="quick-access-information">
                    <strong>{item.titulo}</strong>
                    <span>{item.descripcion}</span>
                  </div>

                  <ChevronRight size={19} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="dashboard-panel activity-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">MOVIMIENTOS</span>
              <h2>Actividad reciente</h2>
            </div>

            <span className="activity-live">
              <span />
              Reciente
            </span>
          </div>

          <div className="activity-list">
            {actividades.map((item, index) => {
              const Icon = item.icono;

              return (
                <div className="activity-item" key={index}>
                  <div className={`activity-icon ${item.color}`}>
                    <Icon size={18} />
                  </div>

                  <div className="activity-information">
                    <p>
                      <strong>{item.usuario}</strong>{" "}
                      {item.accion} <b>{item.contenido}</b>
                    </p>

                    <span>
                      <Clock3 size={12} />
                      {item.tiempo}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="activity-footer">
            <CheckCircle2 size={16} />
            El historial completo estará disponible próximamente.
          </div>
        </div>
      </section>

      {/* ESTADO DEL SITIO */}
      <section className="dashboard-site-status">
        <div className="site-status-icon">
          <Globe size={22} />
        </div>

        <div className="site-status-information">
          <strong>Tu sitio web ACTIVA</strong>
          <span>Espacio de administración del contenido público.</span>
        </div>

        <div className="site-status-label">
          <span />
          Panel en construcción
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
