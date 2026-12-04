
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Minus,
  FilePdf,
  LinkSimple,
  ArrowUpRight,
  Scales,
  FileText,
  Image as ImageIcon,
} from "@phosphor-icons/react";

import styles from "../components/style/Transparencia.module.css";

import InformacionNNA from "./InformacionNNA";
import InformacionMujeres from "./InformacionMujeres";

import VisorPDF from "../components/VisorPDF";
import VisorImagen from "../components/VisorImagen";
import VisorExcel from "../components/VisorExcel";

import organigrama from "../assets/organigrama.webp";
import mapaProcesos from "../assets/mapa-de-procesos.webp";

// =========================================================
// MÓDULOS DE TRANSPARENCIA
// =========================================================

const modulos = [
  {
    numero: "01",
    titulo: "ANEXO TÉCNICO 1. ACCESIBILIDAD WEB",
    elementos: [
      {
        titulo: "Certificados de Accesibilidad",
        descripcion: "Consultar información",
        icono: "link",
        externo: "../pages/CertificadosAccesibilidad.jsx",
      },
    ],
  },
  {
    numero: "02",
    titulo: "CERTIFICADOS JURÍDICOS",
    elementos: [
      {
        titulo: "Sistema Único de Información Normativa – SUIN",
        descripcion: "Consultar normativa",
        icono: "link",
        externo: "https://www.suin-juriscol.gov.co/index.html",
      },
      {
        titulo: "Certificación ITA de acciones de mejora veedurías",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-veedurias.pdf",
      },
      {
        titulo: "Certificación ITA de Contenido decisiones",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-contenidos-decisiones.pdf",
      },
      {
        titulo:
          "Certificación ITA de formatos o modelos de contratos o pliegos tipo",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-formatos-modelos.pdf",
      },
      {
        titulo: "Certificación ITA de la Agenda Regulatoria",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-agenda-regulatoria.pdf",
      },
      {
        titulo: "Certificación ITA de la Rendición de Cuentas",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-rendicion-cuentas.pdf",
      },
      {
        titulo: "Certificación ITA de la Normativa para Comentarios",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-proyectos-normativos.pdf",
      },
      {
        titulo: "Certificación ITA de Tramites",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-tramites.pdf",
      },
      {
        titulo: "Certificación ITA de SUIN",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/certificacion-ita-SUIN.pdf",
      },
      {
        titulo: "SECOP",
        descripcion: "Consultar normativa",
        icono: "link",
        externo: "https://community.secop.gov.co/STS/Users/Login/Index",
      },
    ],
  },
  {
    numero: "03",
    titulo: "INFORMACIÓN DE LA ENTIDAD",
    elementos: [
      {
        titulo: "Misión",
        descripcion:
          "Brindar soluciones integrales en operación logística y la administración de parques que permitan el disfrute de la VIDA de todas y todos los antioqueños; promoviendo la tecnología, la innovación, para de esta manera, impulsar el desarrollo del entorno y el progreso socioeconómico de la región Antioqueña.",
        tipo: "texto",
      },
      {
        titulo: "Visión",
        descripcion:
          "Activa será en el mediano plazo una empresa eficiente y rentable, que se consolida en el mercado como una alternativa atractiva para la realización de eventos y la promoción del territorio antioqueño, soportada con una estructura ágil, flexible y eficaz; el conocimiento de su mercado y el aprovechamiento de los desarrollos tecnológicos.",
        tipo: "texto",
      },
      {
        titulo: "Manual de Funciones y Deberes",
        descripcion: "Visualizar documento PDF",
        icono: "pdf",
        archivo: "/Transparencia/RESOLUCION-006-MANUAL-DE-FUNCIONES.pdf",
      },
    ],
  },
  {
    numero: "04",
    titulo: "NORMATIVA",
    secciones: [
      {
        titulo: "Información normativa",
        elementos: [
          {
            titulo: "Sistema Único de Información Normativa – SUIN",
            descripcion: "Consultar normativa",
            icono: "link",
            externo: "https://www.suin-juriscol.gov.co/index.html",
          },
          {
            titulo: "SECOP",
            descripcion: "Consultar plataforma",
            icono: "link",
            externo: "https://community.secop.gov.co/STS/Users/Login/Index",
          },
        ],
      },
      {
        titulo: "Información institucional",
        elementos: [
          {
            titulo: "Organigrama",
            descripcion: "Visualizar organigrama",
            icono: "imagen",
            tipo: "imagen",
            archivo: organigrama,
          },
          {
            titulo: "Mapa de procesos",
            descripcion: "Visualizar mapa de procesos",
            icono: "imagen",
            tipo: "imagen",
            archivo: mapaProcesos,
          },
          {
            titulo: "Calendario de Actividades",
            descripcion: "Consultar calendario",
            icono: "link",
            ruta: "/calendario",
          },
        ],
      },
      {
        titulo: "Atención y control",
        elementos: [
          {
            titulo: "Solicitudes, quejas y reclamos",
            descripcion: "Acceder al mecanismo de atención",
            icono: "link",
            ruta: "/pqrsdf",
          },
          {
            titulo: "Entes y autoridades que lo vigilan",
            descripcion: "Visualizar documento Excel",
            icono: "excel",
            tipo: "excel",
            archivo:
              "/Transparencia/Entes-Autoridades-que-lo-vigilan.xlsx",
          },
          {
            titulo:
              "Servicio al público, normas, formularios y protocolos de atención",
            descripcion: "Consultar documentos PDF",
            icono: "pdf",
          },
        ],
      },
      {
        titulo: "Caracterizaciones",
        elementos: [
          {
            titulo: "Caracterización Eventos ACTIVA",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Gestión Administrativa",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Programa de Gestión Documental",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Gestión Financiera",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Gestión de Talentos",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Mejoramiento Activo",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Orientación Estratégica",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Proyectos de Operación Logística",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Relacionamiento Corporativo",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
          {
            titulo: "Caracterización Suministro de Bienes y Servicios",
            descripcion: "Consultar documento PDF",
            icono: "pdf",
          },
        ],
      },
    ],
  },
  {
  numero: "05",
  titulo: "CONTRATACIÓN",
  elementos: [
    {
      titulo: "Información de gestión contractual en el SECOP",
      descripcion: "Consultar información contractual",
      icono: "link",
      externo: "https://community.secop.gov.co/Public/Common/GoogleReCaptcha/Index?previousUrl=https%3a%2f%2fcommunity.secop.gov.co%2fPublic%2fTendering%2fContractNoticeManagement%2fIndex%3fcurrentLanguage%3des-CO%26Page%3dlogin%26Country%3dCO%26SkinName%3dCCE",
    },
    {
      titulo: "Publicación de la ejecución de los contratos",
      descripcion: "Consultar publicación",
      icono: "link",
      externo: "http://www.gestiontransparente.com/",
    },
    {
      titulo: "Manual de Contratación – Acuerdo 001 de 2023",
      descripcion: "Visualizar documento PDF",
      icono: "pdf",
      tipo: "pdf",
      archivo:
        "/Transparencia/Manual de Contratación – Acuerdo 001 de 2023.pdf",
    },
    {
      titulo: "Plan Anual de Adquisiciones",
      descripcion: "Visualizar documento Excel",
      icono: "excel",
      tipo: "excel",
      archivo: "/Transparencia/Plan-anual-de-adquisiciones.xlsx",
    },
    {
      titulo: "Contratistas 2026",
      descripcion: "Visualizar documento Excel",
      icono: "excel",
      tipo: "excel",
      archivo: "/Transparencia/Contratistas2026.xlsx",
    },
    {
      titulo: "Formato de Seguimiento Contractual – SBS-F67",
      descripcion: "Visualizar documento Excel",
      icono: "excel",
      tipo: "excel",
      archivo:
        "/Transparencia/SBS-F67 - Formato de Seguimiento Contractual.xlsx",
    },
  ],
},
  {
    numero: "06",
    titulo: "PLANEACIÓN",
    secciones: [
      { titulo: "Planeación y gestión", elementos: [] },
      { titulo: "Resoluciones de presupuesto", elementos: [] },
      { titulo: "Ejecución presupuestal", elementos: [] },
    ],
  },
  {
    numero: "07",
    titulo: "PARTICIPA",
    elementos: [],
  },
  {
    numero: "08",
    titulo: "INFORMACIÓN ESPECÍFICA PARA GRUPOS DE INTERÉS",
    elementos: [
      {
        titulo: "Información para niños, niñas y adolescentes",
        descripcion: "Consultar información",
        icono: "link",
        vista: "InformacionNNA",
      },
      {
        titulo: "Información para mujeres",
        descripcion: "Consultar información",
        icono: "link",
        vista: "InformacionMujeres",
      },
    ],
  },
  {
    numero: "09",
    titulo:
      "OBLIGACIÓN DE REPORTE DE INFORMACIÓN ESPECÍFICA POR PARTE DE LA ENTIDAD",
    elementos: [],
  },
  {
    numero: "10",
    titulo: "MENÚ - ATENCIÓN Y SERVICIOS A LA CIUDADANÍA",
    elementos: [],
  },
  {
    numero: "11",
    titulo: "PLANES",
    secciones: [
      { titulo: "Planes 2026", elementos: [] },
      { titulo: "Planes 2025", elementos: [] },
      { titulo: "Planes 2024", elementos: [] },
    ],
  },
  {
    numero: "12",
    titulo: "SECCIÓN DE NOTICIAS",
    elementos: [],
  },
  {
    numero: "13",
    titulo: "CONDICIONES TÉCNICAS MÍNIMAS Y DE SEGURIDAD DIGITAL WEB",
    elementos: [],
  },
  {
    numero: "14",
    titulo: "RESOLUCIONES",
    secciones: [
      { titulo: "Resoluciones 2021 – 2025", elementos: [] },
    ],
  },
  {
    numero: "15",
    titulo: "ACUERDOS",
    secciones: [
      { titulo: "Acuerdos 2025", elementos: [] },
      { titulo: "Acuerdos 2024", elementos: [] },
      { titulo: "Acuerdos 2023", elementos: [] },
      { titulo: "Acuerdos 2022", elementos: [] },
      { titulo: "Acuerdos 2020", elementos: [] },
    ],
  },
  {
    numero: "16",
    titulo: "INFORMES",
    elementos: [],
  },
  {
    numero: "17",
    titulo: "DECRETO ORDENANZAL",
    elementos: [],
  },
  {
    numero: "18",
    titulo: "ESTADOS FINANCIEROS",
    secciones: [
      { titulo: "Estados financieros 2026", elementos: [] },
      { titulo: "Estados financieros 2025", elementos: [] },
      { titulo: "Estados financieros 2024", elementos: [] },
    ],
  },
  {
    numero: "19",
    titulo: "DIRECTORIO DE FUNCIONARIOS",
    secciones: [
      { titulo: "Oficina", elementos: [] },
      { titulo: "Líneas de Atención", elementos: [] },
      { titulo: "Enlaces de Interés", elementos: [] },
    ],
  },
  {
    numero: "20",
    titulo: "DOCUMENTOS DE LEY",
    elementos: [],
  },
];

// =========================================================
// ICONOS
// =========================================================

const iconos = {
  pdf: FilePdf,
  link: LinkSimple,
  imagen: ImageIcon,
  excel: FileText,
};

// =========================================================
// COMPONENTE
// =========================================================

function Transparencia() {
  const navigate = useNavigate();

  const [abiertos, setAbiertos] = useState([]);
  const [vistaActual, setVistaActual] = useState(null);

  const toggleModulo = (numero) => {
    setAbiertos((actuales) =>
      actuales.includes(numero)
        ? actuales.filter((item) => item !== numero)
        : [...actuales, numero]
    );
  };

  // =======================================================
  // RENDERIZAR ELEMENTOS
  // =======================================================

  const renderElemento = (elemento, indice) => {
    if (elemento.tipo === "texto") {
      return (
        <div className={styles.textSection} key={indice}>
          <h4>{elemento.titulo}</h4>
          <p>{elemento.descripcion}</p>
        </div>
      );
    }

    const Icono = iconos[elemento.icono] || FileText;

    const contenido = (
      <>
        <span className={styles.linkIcon}>
          <Icono size={23} weight="duotone" />
        </span>

        <span className={styles.linkText}>
          <strong>{elemento.titulo}</strong>
          <small>{elemento.descripcion}</small>
        </span>

        {(elemento.externo ||
          elemento.ruta ||
          elemento.tipo === "imagen" ||
          elemento.tipo === "excel") && (
          <ArrowUpRight className={styles.linkArrow} size={19} />
        )}
      </>
    );

    // NAVEGACIÓN A OTRAS PÁGINAS

    if (elemento.ruta) {
      return (
        <button
          type="button"
          className={styles.moduleLink}
          key={indice}
          onClick={() => navigate(elemento.ruta)}
        >
          {contenido}
        </button>
      );
    }

    // VISTAS INTERNAS

    if (elemento.vista) {
      return (
        <button
          type="button"
          className={styles.moduleLink}
          key={indice}
          onClick={() => setVistaActual(elemento.vista)}
        >
          {contenido}
        </button>
      );
    }

    // VISOR DE IMÁGENES

    if (elemento.tipo === "imagen" && elemento.archivo) {
      return (
        <button
          type="button"
          className={styles.moduleLink}
          key={indice}
          onClick={() =>
            setVistaActual({
              tipo: "imagen",
              archivo: elemento.archivo,
              titulo: elemento.titulo,
            })
          }
        >
          {contenido}
        </button>
      );
    }

    // VISOR PDF

    if (elemento.icono === "pdf" && elemento.archivo) {
      return (
        <button
          type="button"
          className={styles.moduleLink}
          key={indice}
          onClick={() =>
            setVistaActual({
              tipo: "pdf",
              archivo: elemento.archivo,
              titulo: elemento.titulo,
            })
          }
        >
          {contenido}
        </button>
      );
    }

    // VISOR EXCEL

    if (elemento.tipo === "excel" && elemento.archivo) {
      return (
        <button
          type="button"
          className={styles.moduleLink}
          key={indice}
          onClick={() =>
            setVistaActual({
              tipo: "excel",
              archivo: elemento.archivo,
              titulo: elemento.titulo,
            })
          }
        >
          {contenido}
        </button>
      );
    }

    // ENLACES EXTERNOS

    if (elemento.externo) {
      return (
        <a
          className={styles.moduleLink}
          href={elemento.externo}
          target="_blank"
          rel="noopener noreferrer"
          key={indice}
        >
          {contenido}
        </a>
      );
    }

    return (
      <div className={styles.moduleLink} key={indice}>
        {contenido}
      </div>
    );
  };

  // =======================================================
  // VISTAS INTERNAS
  // =======================================================

  const mostrandoNNA = vistaActual === "InformacionNNA";
  const mostrandoMujeres = vistaActual === "InformacionMujeres";

  return (
    <div className={styles.transparenciaPage}>
      {mostrandoNNA ? (
        <InformacionNNA />
      ) : mostrandoMujeres ? (
        <InformacionMujeres />
      ) : (
        <main>
          {/* ENCABEZADO */}

          <section className={styles.hero}>
            <div className={styles.heroContent}>
              <span className={styles.heroLabel}>
                ANTIOQUIA · COLOMBIA
              </span>

              <h1>Transparencia</h1>

              <p>
                Acceso a la información, participación ciudadana y rendición
                de cuentas
              </p>
            </div>
          </section>

          {/* INTRODUCCIÓN */}

          <section className={styles.intro}>
            <div className={styles.introIcon}>
              <Scales size={30} weight="duotone" />
            </div>

            <p>
              En esta sección, ACTIVA pone a disposición de la ciudadanía la
              información institucional, administrativa y de gestión, en
              cumplimiento de los principios de transparencia, acceso a la
              información pública y rendición de cuentas. Nuestro objetivo es
              garantizar que cualquier persona pueda conocer cómo funciona
              la entidad, cómo se toman las decisiones y cómo se gestionan
              los recursos.
            </p>
          </section>

          {/* MÓDULOS */}

          <section className={styles.modulesSection}>
            <div className={styles.sectionHeading}>
              <span>INFORMACIÓN PÚBLICA</span>
              <h2>Consulta nuestros documentos</h2>
              <p>
                Explora los módulos y encuentra la información institucional
                de ACTIVA.
              </p>
            </div>

            <div className={styles.modulesList}>
              {modulos.map((modulo) => {
                const estaAbierto = abiertos.includes(modulo.numero);

                return (
                  <div
                    className={`${styles.module} ${
                      estaAbierto ? styles.moduleOpen : ""
                    }`}
                    key={modulo.numero}
                  >
                    <button
                      type="button"
                      className={styles.moduleSummary}
                      aria-expanded={estaAbierto}
                      onClick={() => toggleModulo(modulo.numero)}
                    >
                      <div className={styles.moduleInfo}>
                        <span className={styles.moduleNumber}>
                          {modulo.numero}
                        </span>

                        <span className={styles.moduleTitle}>
                          {modulo.titulo}
                        </span>
                      </div>

                      <span className={styles.moduleToggle}>
                        {estaAbierto ? (
                          <Minus size={20} />
                        ) : (
                          <Plus size={20} />
                        )}
                      </span>
                    </button>

                    <div
                      className={styles.moduleContentWrapper}
                      aria-hidden={!estaAbierto}
                    >
                      <div className={styles.moduleContentInner}>
                        <div className={styles.moduleContent}>
                          {modulo.elementos?.length > 0 && (
                            <div className={styles.moduleLinksGrid}>
                              {modulo.elementos.map(renderElemento)}
                            </div>
                          )}

                          {modulo.secciones?.map((seccion, indice) => (
                            <div
                              className={styles.moduleSubsection}
                              key={indice}
                            >
                              <h4>{seccion.titulo}</h4>

                              <div className={styles.moduleLinksGrid}>
                                {seccion.elementos.map(renderElemento)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {/* VISOR PDF */}

      {vistaActual?.tipo === "pdf" && (
        <VisorPDF
          titulo={vistaActual.titulo}
          archivo={vistaActual.archivo}
          onCerrar={() => setVistaActual(null)}
        />
      )}

      {/* VISOR DE IMÁGENES */}

      {vistaActual?.tipo === "imagen" && (
        <VisorImagen
          titulo={vistaActual.titulo}
          archivo={vistaActual.archivo}
          onCerrar={() => setVistaActual(null)}
        />
      )}

      {/* VISOR EXCEL */}

      {vistaActual?.tipo === "excel" && (
        <VisorExcel
          titulo={vistaActual.titulo}
          archivo={vistaActual.archivo}
          onCerrar={() => setVistaActual(null)}
        />
      )}
    </div>
  );
}

export default Transparencia;
