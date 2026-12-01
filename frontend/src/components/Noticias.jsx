
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarBlank } from '@phosphor-icons/react';

import noticias from '../data/noticias';
import styles from './style/noticias.module.css';

function Noticias({
  mostrarEncabezado = true,
  mostrarBotonTodas = true,
}) {
  return (
    <section className={styles.newsSection} id="noticias">
      <div className={styles.newsContainer}>

        {mostrarEncabezado && (
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>
              ACTUALIDAD ACTIVA
            </span>

            <h2>
              Noticias que <span>nos mueven</span>
            </h2>

            <p>
              Conoce nuestros proyectos, acontecimientos y acciones
              que contribuyen al desarrollo de Antioquia.
            </p>
          </div>
        )}

        <div className={styles.newsGrid}>
          {noticias.map((noticia) => (
            <article className={styles.newsCard} key={noticia.id}>
              <Link
                to={`/noticias/${noticia.slug}`}
                className={styles.newsImage}
                aria-label={`Leer noticia: ${noticia.titulo}`}
              >
                <img
                  src={noticia.imagen}
                  alt={noticia.alt}
                />

                <span className={styles.newsCategory}>
                  {noticia.categoria}
                </span>
              </Link>

              <div className={styles.newsContent}>
                <span className={styles.newsDate}>
                  <CalendarBlank size={17} weight="bold" />
                  {noticia.fecha}
                </span>

                <h3>{noticia.titulo}</h3>

                <p>{noticia.descripcion}</p>

                <Link
                  to={`/noticias/${noticia.slug}`}
                  className={styles.newsButton}
                >
                  Leer noticia
                  <ArrowUpRight size={19} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {mostrarBotonTodas && (
          <div className={styles.newsFooter}>
            <Link
              to="/noticias-general"
              className={styles.allNewsButton}
            >
              Explorar todas las noticias
              <ArrowUpRight size={19} weight="bold" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}

export default Noticias;
