
import HeaderImagenes from "../components/HeaderImagenes";

import activa from "../assets/tarjeta5.png";
import volcan from "../assets/volcan4.webp";
import tulioOspina from "../assets/TULIO.jpg";
import cafestival from "../assets/Cafestival16.jpeg";
import cerroTusa from "../assets/img2.webp";

function Home() {
  const slides = [
    {
      image: activa,
      eyebrow: "E.I.C.E de Gobernación de Antioquia",
      title: "Hacemos posible",
      highlight: "grandes experiencias",
      description:
        "Somos una empresa industrial y comercial de la Gobernación de Antioquia. Diseñamos, planeamos y operamos soluciones logísticas para proyectos y eventos que generan impacto.",
      primaryButton: {
        text: "Conoce nuestros servicios",
        href: "#servicios",
      },
      secondaryButton: {
        text: "Conoce ACTIVA",
        to: "/quienes-somos",
      },
    },

    {
      image: volcan,
      title: "Volcán de Lodo",
      highlight: "de Arboletes",
      description:
        "Conoce más sobre este proyecto y el trabajo de ACTIVA en el Volcán de Lodo de Arboletes.",
      primaryButton: {
        text: "Conoce la noticia",
        to: "/noticias/volcan-arboletes",
      },
    },

    {
      image: tulioOspina,
      title: "Tulio Ospina",
      highlight: "un espacio para grandes experiencias",
      description:
        "Descubre este escenario y las experiencias que hacen parte de la gestión de ACTIVA.",
      primaryButton: {
        text: "Conoce más",
        to: "/tulio-ospina",
      },
    },

    {
      image: cafestival,
      title: "Caféstival",
      highlight: "una experiencia alrededor del café",
      description:
        "Un espacio para disfrutar, descubrir y celebrar la cultura del café.",
      primaryButton: {
        text: "Descubre Caféstival",
        to: "/cafestival",
      },
    },

    {
      image: cerroTusa,
      title: "Cerro Tusa",
      highlight: "un paisaje extraordinario",
      description:
        "Descubre Cerro Tusa y déjate sorprender por uno de los paisajes más representativos de Antioquia.",
      primaryButton: {
        text: "Conoce más",
        to: "/cerro-tusa",
      },
    },
  ];

  return (
    <main>
      <HeaderImagenes
        slides={slides}
        interval={7000}
        sideInfo="ANTIOQUIA · COLOMBIA"
      />
    </main>
  );
}

export default Home;
