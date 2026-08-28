import "./footer.css";
import imagen_ubicacion from "../../assets/imagenes/ubicacion.png";
import imagen_whatsapp from "../../assets/imagenes/whatsapp.png";
import imagen_reloj from "../../assets/imagenes/reloj.png";
import imagen_instagram from "../../assets/imagenes/instagram.png";

export const Footer = () => {
  return (
    <footer className="footer">
      <h2 className="titulo_principal_footer">CRAZY CHICKEN</h2>
      <h3 className="titulo_secundario_footer">
        Pollo broaster y asados al barril
      </h3>

      <div className="contenido_footer">
        <div className="ubicacion_footer">
          <p className="titulo_referencia_footer">
            <img src={imagen_ubicacion} className="imagen_footer" alt="simbolo de ubicacion"/> UBICACIÓN:
          </p>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Calle+16A+Manzana+1+Parque+Verde+Villagorgona+Candelaria+Valle+del+Cauca+Colombia"
            target="_blank"
            rel="noopener noreferrer"
            className="link_footer"
          >
            Calle 16a manzana 1 Parque Verde Villagorgona
          </a>
        </div>

        <div className="whastapp_footer">
          <p className="titulo_referencia_footer">CONTACTO:</p>
          <a
            href="https://wa.me/573225794050?text=Hola%20Crazy%20Chicken,%20quiero%20hacer%20un%20pedido"
            target="_blank"
            rel="noopener noreferrer"
            className="link_footer"
          >
            <img src={imagen_whatsapp} className="imagen_footer" alt="simbolo de whatsapp"/>
            3225794050
          </a>

          <p className="texto_correo_footer">carlosandrescm@gmail.com</p>
        </div>

        <div className="horarios_footer">
          <p className="titulo_referencia_footer">
            <img src={imagen_reloj} className="imagen_footer" alt="imagen referencia reloj-horarios"/>
            HORARIOS:
          </p>
          <ul className="lista_horarios_footer">
            <li>Lunes a Jueves: 16:00 a 22:00</li>
            <li>Viernes: 16:00 a 23:00</li>
            <li>sabado, domingo y festivo: 11:00 a 23:00</li>
          </ul>
        </div>
      </div>

      <div className="social_footer">
        <p className="titulo_referencia_footer">SIGUENOS</p>
        <a
          href="https://www.instagram.com/crazychicken744?utm_source=qr&igsh=MWt2amR5dmd3aHBraA=="
          target="_blank"
          rel="noopener noreferrer"
          className="link_footer"
        >
          <img src={imagen_instagram} className="imagen_footer" alt="imagen de instagram"/>
          @CRAZYCHICKEN744
        </a>
      </div>
      <div className="contenedor_final_footer">
        <p className="texto_final_footer">
          © 2026 Crazy Chicken · Todos los derechos reservados
        </p>
        <div className="contenedor_publicidad">
          <p className="texto_final_footer">
            Quieres una pagina para tu negocio o emprendimiento?
          </p>
          <p className="texto_final_footer">
            Escribeme
            <a
              href="https://wa.me/573128593314?text=Hola%20quiero%20desarrollar%20una%20pagina"
              target="_blank"
              rel="noopener noreferrer"
              className="link_footer"
            >
              <img src={imagen_whatsapp} className="imagen_footer"  alt="simbolo de whatsapp"/>
              3128593314
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
