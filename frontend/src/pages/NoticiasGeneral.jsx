
import styles from '../components/style/NoticiasGeneral.module.css';

import HeaderDegradado from '../components/HeaderDegradado';
import Noticias from '../components/Noticias';

function NoticiasGeneral() {
  return (
    <>
      <HeaderDegradado
        eyebrow="ACTUALIDAD ACTIVA"
        title="Noticias"
        highlight="ACTIVA"
        description="Conoce las últimas noticias, proyectos y acontecimientos de ACTIVA."
      />

      {/* Introducción de noticias */}
      <section className={styles.generalNewsIntro}>
        <div className={styles.generalNewsContainer}>

          <span className={styles.generalNewsSectionLabel}>
            <span className={styles.labelDot}></span>
            ACTUALIDAD ACTIVA
          </span>

          <h2>
            Noticias, avances y
            <span> acontecimientos.</span>
          </h2>

          <p>
            Aquí encontrarás todas las noticias, proyectos y actividades de la
            <strong>
              {' '}Empresa de Parques y Eventos de Antioquia ACTIVA.
            </strong>
            {' '}Te contamos cómo trabajamos día a día para generar bienestar,
            fortalecer el turismo y crear espacios de encuentro que impactan
            positivamente a todos los antioqueños.
          </p>

        </div>
      </section>

      {/* Listado de noticias */}
      <Noticias
        mostrarEncabezado={false}
        mostrarBotonTodas={false}
      />
    </>
  );
}

export default NoticiasGeneral;
