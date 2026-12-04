import { useEffect } from "react";
import { X, FilePdf } from "@phosphor-icons/react";
import styles from "./style/VisorPDF.module.css";

const VisorPDF = ({ archivo, titulo = "Documento PDF", onCerrar }) => {
  useEffect(() => {
  // Evitar que se desplace el contenido que está detrás de la ventana
  const overflowAnterior = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = overflowAnterior;
  };
}, []);

  useEffect(() => {
    const cerrarConEscape = (event) => {
      if (event.key === "Escape") {
        onCerrar?.();
      }
    };

    window.addEventListener("keydown", cerrarConEscape);

    return () => {
      window.removeEventListener("keydown", cerrarConEscape);
    };
  }, [onCerrar]);

  if (!archivo) return null;

  const pdfUrl = `${archivo}#toolbar=0&navpanes=0&scrollbar=1`;

  return (
    <div className={styles.overlay} onMouseDown={(e) => {
      if (e.target === e.currentTarget) onCerrar?.();
    }}>
      <section
        className={styles.ventana}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
      >
        <header className={styles.header}>
          <div className={styles.documentoInfo}>
            <div className={styles.icono}>
              <FilePdf size={25} weight="duotone" />
            </div>

            <div className={styles.textos}>
              <span className={styles.etiqueta}>
                ACTIVA · TRANSPARENCIA
              </span>
              <h2>{titulo}</h2>
            </div>
          </div>

          <button
            type="button"
            className={styles.botonCerrar}
            onClick={onCerrar}
            aria-label="Cerrar visor PDF"
            title="Cerrar documento"
          >
            <X size={23} weight="bold" />
          </button>
        </header>

        <div className={styles.contenido}>
          <iframe
            src={pdfUrl}
            title={titulo}
            className={styles.pdf}
          />
        </div>

        <footer className={styles.footer}>
          <span>Visualización de documentos</span>
          <span>ACTIVA · Gobernación de Antioquia</span>
        </footer>
      </section>
    </div>
  );
};

export default VisorPDF;
