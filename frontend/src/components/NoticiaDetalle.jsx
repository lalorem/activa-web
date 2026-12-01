import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  ArrowRight,
  ArrowUpRight,
  CalendarBlank,
  CaretLeft,
  CaretRight,
  ChatCircle,
  FacebookLogo,
  InstagramLogo,
  LinkSimple,
  PaperPlaneTilt,
  Quotes,
  Tag,
  WhatsappLogo,
  XLogo,
} from '@phosphor-icons/react';

import noticias from '../data/noticias';
import styles from './style/NoticiaDetalle.module.css';

function NoticiaDetalle({ slug }) {
  const noticia = noticias.find((item) => item.slug === slug);

  const [imagenActual, setImagenActual] = useState(0);
  const [mensajeComentario, setMensajeComentario] = useState('');

  const galeria = noticia?.galeria?.length
    ? noticia.galeria
    : noticia?.imagen
      ? [noticia.imagen]
      : [];

  useEffect(() => {
    setImagenActual(0);
    setMensajeComentario('');
  }, [slug]);

  if (!noticia) {
    return (
      <main className={styles.notFound}>
        <h1>Noticia no encontrada</h1>
        <p>Lo sentimos, la noticia que buscas no está disponible.</p>
        <Link to="/noticias-general">
          <ArrowRight size={19} />
          Volver a noticias
        </Link>
      </main>
    );
  }

  const cambiarImagen = (direccion) => {
    setImagenActual((actual) => {
      return (actual + direccion + galeria.length) % galeria.length;
    });
  };

  const obtenerPosicion = (indice) => {
    if (indice === imagenActual) return 'active';

    if (indice === (imagenActual - 1 + galeria.length) % galeria.length) {
      return 'prev';
    }

    if (indice === (imagenActual + 1) % galeria.length) {
      return 'next';
    }

    return 'hidden';
  };

  const copiarEnlace = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMensajeComentario('Enlace copiado correctamente.');
    } catch {
      setMensajeComentario('No fue posible copiar el enlace.');
    }
  };

  const compartir = (red) => {
    const url = encodeURIComponent(window.location.href);
    const titulo = encodeURIComponent(noticia.titulo);

    const enlaces = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${titulo}`,
      whatsapp: `https://wa.me/?text=${titulo}%20${url}`,
    };

    window.open(enlaces[red], '_blank', 'noopener,noreferrer');
  };

  const noticiasRelacionadas = noticias
    .filter((item) => item.slug !== noticia.slug)
    .slice(0, 2);

  return (
    <main className={styles.newsPage}>
      {/* CARRUSEL DE IMÁGENES */}

      {galeria.length > 0 && (
        <section className={styles.newsGallery}>
          <div className={styles.newsSlider}>
            {galeria.map((imagen, indice) => (
              <button
                type="button"
                key={`${noticia.slug}-${indice}`}
                className={`${styles.newsSlide} ${styles[obtenerPosicion(indice)]}`}
                onClick={() => {
                  if (obtenerPosicion(indice) === 'prev') {
                    cambiarImagen(-1);
                  } else if (obtenerPosicion(indice) === 'next') {
                    cambiarImagen(1);
                  }
                }}
                aria-label={`Ver imagen ${indice + 1}`}
              >
                <img
                  src={imagen}
                  alt={`${noticia.alt || noticia.titulo} - imagen ${indice + 1}`}
                />
              </button>
            ))}

            {galeria.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.newsSliderBtn} ${styles.newsSliderPrev}`}
                  onClick={() => cambiarImagen(-1)}
                  aria-label="Imagen anterior"
                >
                  <CaretLeft size={25} weight="bold" />
                </button>

                <button
                  type="button"
                  className={`${styles.newsSliderBtn} ${styles.newsSliderNext}`}
                  onClick={() => cambiarImagen(1)}
                  aria-label="Imagen siguiente"
                >
                  <CaretRight size={25} weight="bold" />
                </button>

                <div className={styles.newsSliderDots}>
                  {galeria.map((_, indice) => (
                    <button
                      type="button"
                      key={indice}
                      className={`${styles.newsSliderDot} ${
                        indice === imagenActual ? styles.dotActive : ''
                      }`}
                      onClick={() => setImagenActual(indice)}
                      aria-label={`Ir a la imagen ${indice + 1}`}
                      aria-current={indice === imagenActual ? 'true' : undefined}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* CONTENIDO DE LA NOTICIA */}

      <article className={styles.newsArticle}>
        <Link to="/noticias-general" className={styles.backLink}>
          <CaretLeft size={18} weight="bold" />
          Volver a noticias
        </Link>

        <div className={styles.newsCategory}>
          {noticia.categoria || 'ACTUALIDAD'}
        </div>

        <h1 className={styles.newsTitle}>{noticia.titulo}</h1>

        <div className={styles.newsMeta}>
          <span>
            <CalendarBlank size={18} />
            {noticia.fecha}
          </span>

          <span className={styles.metaSeparator}>•</span>

          <span>
            <Tag size={18} />
            {noticia.categoria || 'Actualidad'}
          </span>

          <span className={styles.metaSeparator}>•</span>

          <span>
            <ChatCircle size={18} />
            Comentarios
          </span>
        </div>

        <div className={styles.newsTitleLine} />

        <div className={styles.newsContent}>
          {noticia.introduccion && (
            <p className={styles.newsIntro}>{noticia.introduccion}</p>
          )}

          {noticia.contenido?.length > 0 ? (
            noticia.contenido.map((parrafo, indice) => (
              <p key={indice}>{parrafo}</p>
            ))
          ) : (
            <p className={styles.emptyContent}>
              El contenido completo de esta noticia estará disponible próximamente.
            </p>
          )}
        </div>

        {/* COMPARTIR */}

        <div className={styles.newsShare}>
          <span>Compartir noticia</span>

          <div className={styles.newsShareButtons}>
            <button
              type="button"
              onClick={() => compartir('facebook')}
              aria-label="Compartir en Facebook"
            >
              <FacebookLogo size={20} />
            </button>

            <button
              type="button"
              onClick={() => compartir('x')}
              aria-label="Compartir en X"
            >
              <XLogo size={20} />
            </button>

            <button
              type="button"
              onClick={() => compartir('whatsapp')}
              aria-label="Compartir en WhatsApp"
            >
              <WhatsappLogo size={20} />
            </button>

            <button
              type="button"
              onClick={copiarEnlace}
              aria-label="Copiar enlace"
            >
              <LinkSimple size={20} />
            </button>
          </div>
        </div>

        {mensajeComentario && (
          <p className={styles.shareMessage}>{mensajeComentario}</p>
        )}
      </article>

      {/* COMENTARIOS */}

      <section className={styles.commentsSection}>
        <div className={styles.commentsContainer}>
          <header className={styles.commentsHeader}>
            <span className={styles.sectionKicker}>PARTICIPA</span>
            <h2>Déjanos tu comentario</h2>
            <p>Queremos conocer tu opinión sobre esta noticia.</p>
          </header>

          <form
            className={styles.commentForm}
            onSubmit={(event) => {
              event.preventDefault();
              setMensajeComentario(
                'El envío de comentarios estará disponible próximamente.'
              );
            }}
          >
            <div className={styles.commentFormRow}>
              <div className={styles.commentField}>
                <label htmlFor="commentName">Nombre</label>
                <input
                  id="commentName"
                  type="text"
                  placeholder="Escribe tu nombre"
                  required
                />
              </div>

              <div className={styles.commentField}>
                <label htmlFor="commentEmail">Correo electrónico</label>
                <input
                  id="commentEmail"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  required
                />
              </div>
            </div>

            <div className={styles.commentField}>
              <label htmlFor="commentText">Comentario</label>
              <textarea
                id="commentText"
                rows="5"
                placeholder="Escribe aquí tu comentario..."
                required
              />
            </div>

            <div className={styles.commentSubmitRow}>
              <button type="submit" className={styles.commentSubmit}>
                Enviar comentario
                <PaperPlaneTilt size={18} weight="bold" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* OTRAS NOTICIAS */}

      <section className={styles.relatedNews}>
        <div className={styles.relatedContainer}>
          <div className={styles.relatedHeading}>
            <div>
              <span className={styles.sectionKicker}>ACTIVA</span>
              <h2>También te puede interesar</h2>
            </div>

            <Link to="/noticias-general" className={styles.seeAllNews}>
              Ver todas las noticias
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className={styles.relatedNewsGrid}>
            {noticiasRelacionadas.map((item) => (
              <article className={styles.relatedCard} key={item.id}>
                <Link
                  to={`/noticias/${item.slug}`}
                  className={styles.relatedImage}
                >
                  <img src={item.imagen} alt={item.alt} />

                  <span className={styles.relatedCategory}>
                    {item.categoria}
                  </span>
                </Link>

                <div className={styles.relatedContent}>
                  <span className={styles.relatedDate}>{item.fecha}</span>

                  <h3>{item.titulo}</h3>

                  <p>{item.descripcion}</p>

                  <Link
                    to={`/noticias/${item.slug}`}
                    className={styles.relatedLink}
                  >
                    Leer noticia
                    <ArrowUpRight size={18} weight="bold" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default NoticiaDetalle;