
import { useEffect } from "react";
import { X, Image as ImageIcon } from "@phosphor-icons/react";

import styles from "./style/VisorImagen.module.css";

const VisorImagen = ({
  archivo,
  titulo = "Imagen",
  onCerrar,
}) => {
  useEffect(() => {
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

  return (
    <div
      className={styles.overlay}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onCerrar?.();
        }
      }}
    >
      <section
        className={styles.ventana}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
      >
        <header className={styles.header}>
          <div className={styles.documentoInfo}>
            <div className={styles.icono}>
              <ImageIcon size={25} weight="duotone" />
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
            aria-label="Cerrar visor de imagen"
            title="Cerrar imagen"
          >
            <X size={23} weight="bold" />
          </button>
        </header>

        <div className={styles.contenido}>
          <img
            src={archivo}
            alt={titulo}
            className={styles.imagen}
          />
        </div>

        <footer className={styles.footer}>
          <span>Visualización de imágenes</span>
          <span>ACTIVA · Gobernación de Antioquia</span>
        </footer>
      </section>
    </div>
  );
};

export default VisorImagen;
