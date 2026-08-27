import "./nosotros.css";
import local_crazy from "../../assets/imagenes/local_crazy.png";

export const Nosotros = () => {
  return (
    <section className="nosotros">
      <h1 className="titulo_principal_menu_contenido">CONOCENOS</h1>

      <div className="contenedor_parrafos_nosotros">
        <h2 className="titulo_nosotros">Bienvenidos!!!</h2>

        <p className="parrafo_nosotros">
          <strong>Crazy Chicken</strong> es un emprendimiento gastronómico de
          origen vallecaucano creado por <strong>Carlos Carabalí</strong>,
          emprendedor del Valle del Cauca que decidió desarrollar una propuesta
          propia dentro del sector de alimentos.
        </p>

        <p className="parrafo_nosotros">
          La empresa nació con la iniciativa de ofrecer una alternativa
          gastronómica enfocada en productos, especialmente{" "}
          <strong>pollo broaster y asados al barril</strong>, buscando combinar
          calidad, buen sabor y una experiencia agradable para sus clientes.
        </p>

        <p className="parrafo_nosotros">
          Desde sus inicios, Crazy Chicken ha trabajado en la construcción de
          una identidad propia, caracterizada por una imagen fresca, cercana y
          dinámica. El concepto de la marca busca diferenciarse de las
          propuestas tradicionales mediante una oferta gastronómica atractiva y
          una atención orientada a generar satisfacción y fidelización en sus
          clientes.
        </p>

        <img src={local_crazy} alt="local de cocina crazy chicken" className="imagen_nosotros"/>

        <h2 className="titulo_nosotros">Proyección a futuro</h2>

        <p className="parrafo_nosotros">
          La proyección de <strong>Crazy Chicken</strong> está orientada al
          crecimiento y consolidación de la empresa dentro del sector
          gastronómico, manteniendo como pilares fundamentales la calidad de sus
          productos, la atención al cliente y la innovación.
        </p>

        <p className="parrafo_nosotros">
          En el <strong>corto plazo</strong>, la empresa busca fortalecer su
          presencia en el mercado, aumentar el reconocimiento de la marca y
          construir una base sólida de clientes. Para ello será importante
          continuar mejorando sus productos, procesos de atención, estrategias
          de promoción y presencia en medios digitales.
        </p>

        <p className="parrafo_nosotros">
          La visión de <strong>Carlos Carabalí</strong> como emprendedor
          vallecaucano constituye un elemento fundamental para el futuro de la
          empresa. Su propósito no se limita al crecimiento comercial, sino
          también a construir una marca que represente esfuerzo, emprendimiento
          e innovación desde el Valle del Cauca.
        </p>

        <p className="parrafo_nosotros">
          <strong>
            Crazy Chicken tiene como reto y oportunidad transformar su propuesta
            gastronómica en una marca sólida, competitiva y reconocida
          </strong>
          , manteniendo la calidad y el carácter que dieron origen al proyecto,
          mientras incorpora nuevas estrategias, tecnologías y alternativas de
          crecimiento que le permitan alcanzar una mayor presencia en el
          mercado.
        </p>
      </div>
    </section>
  );
};
