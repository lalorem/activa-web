
import volcan1 from '../assets/volcan1.webp';
import noticia2 from '../assets/noticia2.webp';
import noticia3 from '../assets/noticia3.webp';
import noticia4 from '../assets/noticia4.webp';

const noticias = [
  {
    id: 1,
    slug: 'volcan-arboletes',
    categoria: 'ACTIVA',
    fecha: 'Agosto 2026',
    titulo:
      'El Volcán de Lodo de Arboletes se prepara para convertirse en uno de los parques turísticos más importantes del Caribe colombiano',
    descripcion:
      'Conoce los avances y proyectos que buscan fortalecer el turismo y el desarrollo de Antioquia.',
    imagen: volcan1,
    galeria: [
      volcan1,
      // Agrega aquí las demás imágenes del Volcán de Lodo.
    ],
    alt: 'Volcán de Lodo de Arboletes',
    contenido: [],
  },
  {
    id: 2,
    slug: 'volcan-destino-turistico',
    categoria: 'INSTITUCIONAL',
    fecha: 'Agosto 2026',
    titulo:
      'ACTIVA avanza en la transformación del Volcán de Lodo de Arboletes como destino turístico sostenible del Urabá antioqueño.',
    descripcion:
      'Un proyecto que busca consolidar este territorio como un destino turístico sostenible.',
    imagen: noticia2,
    galeria: [
      noticia2,
      // Agrega aquí las demás imágenes de este proyecto.
    ],
    alt: 'Proyecto turístico del Volcán de Lodo',
    contenido: [],
  },
  {
    id: 3,
    slug: 'atencion-humanitaria-uraba',
    categoria: 'PROYECTOS',
    fecha: 'Agosto 2026',
    titulo:
      'ACTIVA operó la atención humanitaria en Urabá antioqueño durante la emergencia por temporada de lluvias.',
    descripcion:
      'Conoce las acciones desarrolladas para acompañar a las comunidades del departamento.',
    imagen: noticia3,
    galeria: [
      noticia3,
      // Agrega aquí las demás imágenes de atención humanitaria.
    ],
    alt: 'Atención humanitaria en Urabá',
    contenido: [],
  },
  {
    id: 4,
    slug: 'rendicion-cuentas-activa',
    categoria: 'GESTIÓN',
    fecha: 'Agosto 2026',
    titulo:
      'ACTIVA realizó su Rendición de Cuentas Interna y compartió resultados, aprendizajes y proyecciones con su equipo de trabajo.',
    descripcion:
      'Conoce algunos de los resultados y proyectos que hacen parte de nuestra gestión.',
    imagen: noticia4,
    galeria: [
      noticia4,
      // Agrega aquí las demás imágenes de rendición de cuentas.
    ],
    alt: 'Rendición de cuentas ACTIVA',
    contenido: [],
  },
];

export default noticias;
