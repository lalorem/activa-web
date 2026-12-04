
import { useEffect, useMemo, useState } from "react";
import { X, FileXls, FileText } from "@phosphor-icons/react";
import * as XLSX from "xlsx";

import styles from "./style/VisorExcel.module.css";

const VisorExcel = ({
  archivo,
  titulo = "Documento Excel",
  onCerrar,
}) => {
  const [hojas, setHojas] = useState([]);
  const [hojaActiva, setHojaActiva] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Evitar el desplazamiento de la página detrás del visor
  useEffect(() => {
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, []);

  // Cerrar con la tecla Escape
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

  // Cargar y procesar el archivo Excel
  useEffect(() => {
    if (!archivo) return;

    let cancelado = false;

    const cargarExcel = async () => {
      try {
        setCargando(true);
        setError("");
        setHojas([]);
        setHojaActiva("");

        const respuesta = await fetch(archivo);

        if (!respuesta.ok) {
          throw new Error("No fue posible cargar el archivo.");
        }

        const datos = await respuesta.arrayBuffer();
        const libro = XLSX.read(datos, {
          type: "array",
          cellDates: true,
        });

        const hojasProcesadas = libro.SheetNames.map((nombre) => {
          const hoja = libro.Sheets[nombre];

          const filas = XLSX.utils.sheet_to_json(hoja, {
            header: 1,
            defval: "",
            raw: false,
          });

          return {
            nombre,
            filas,
          };
        });

        if (!cancelado) {
          setHojas(hojasProcesadas);
          setHojaActiva(hojasProcesadas[0]?.nombre || "");
        }
      } catch (err) {
        if (!cancelado) {
          setError(
            "No se pudo visualizar el archivo Excel. Verifica que el documento exista y esté disponible."
          );
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    };

    cargarExcel();

    return () => {
      cancelado = true;
    };
  }, [archivo]);

  const datosHoja = useMemo(
    () => hojas.find((hoja) => hoja.nombre === hojaActiva),
    [hojas, hojaActiva]
  );

  // Convertir el número de columna en letras: A, B, C...
  const obtenerLetraColumna = (numero) => {
    let resultado = "";
    let indice = numero;

    while (indice >= 0) {
      resultado = String.fromCharCode((indice % 26) + 65) + resultado;
      indice = Math.floor(indice / 26) - 1;
    }

    return resultado;
  };

  if (!archivo) return null;

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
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
        {/* ENCABEZADO */}

        <header className={styles.header}>
          <div className={styles.documentoInfo}>
            <div className={styles.icono}>
              <FileXls size={25} weight="duotone" />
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
            aria-label="Cerrar visor Excel"
            title="Cerrar documento"
          >
            <X size={23} weight="bold" />
          </button>
        </header>

        {/* CONTENIDO */}

        <div className={styles.contenido}>
          {cargando ? (
            <div className={styles.estado}>
              <div className={styles.spinner} />
              <p>Cargando documento...</p>
            </div>
          ) : error ? (
            <div className={styles.estado}>
              <div className={styles.estadoIcono}>
                <FileText size={34} weight="duotone" />
              </div>

              <h3>No se pudo abrir el documento</h3>
              <p>{error}</p>
            </div>
          ) : hojas.length === 0 ? (
            <div className={styles.estado}>
              <div className={styles.estadoIcono}>
                <FileText size={34} weight="duotone" />
              </div>

              <h3>Documento vacío</h3>
              <p>El archivo no contiene hojas para visualizar.</p>
            </div>
          ) : (
            <div className={styles.excel}>
              {/* PESTAÑAS DE LAS HOJAS */}

              {hojas.length > 1 && (
                <div className={styles.pestanas}>
                  {hojas.map((hoja) => (
                    <button
                      type="button"
                      key={hoja.nombre}
                      className={`${styles.pestana} ${
                        hojaActiva === hoja.nombre
                          ? styles.pestanaActiva
                          : ""
                      }`}
                      onClick={() => setHojaActiva(hoja.nombre)}
                    >
                      {hoja.nombre}
                    </button>
                  ))}
                </div>
              )}

              {/* TABLA */}

              <div className={styles.tablaContenedor}>
                {datosHoja?.filas?.length > 0 ? (
                  <table className={styles.tabla}>
                    <thead>
                      <tr>
                        <th className={styles.numeroFila}>#</th>

                        {Array.from({
                          length: Math.max(
                            0,
                            ...datosHoja.filas.map((fila) => fila.length)
                          ),
                        }).map((_, indice) => (
                          <th key={indice}>
                            {obtenerLetraColumna(indice)}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {datosHoja.filas.map((fila, indiceFila) => (
                        <tr key={indiceFila}>
                          <th className={styles.numeroFila}>
                            {indiceFila + 1}
                          </th>

                          {Array.from({
                            length: Math.max(
                              0,
                              ...datosHoja.filas.map(
                                (item) => item.length
                              )
                            ),
                          }).map((_, indiceColumna) => (
                            <td key={indiceColumna}>
                              {fila[indiceColumna] !== undefined &&
                              fila[indiceColumna] !== null
                                ? String(fila[indiceColumna])
                                : ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className={styles.hojaVacia}>
                    Esta hoja no contiene información.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* PIE */}

        <footer className={styles.footer}>
          <span>Visualización de documentos</span>
          <span>ACTIVA · Gobernación de Antioquia</span>
        </footer>
      </section>
    </div>
  );
};

export default VisorExcel;
