import "./contenido.css";
import { TarjetaMenu } from "../tarjetaMenu/tarjetaMenu.jsx";



export const Contenido = ({setPedido, pedido}) => {
  
  return (
    <section className="contenido">
      <h1 className="titulo_principal_menu_contenido">
        POLLO BROASTER Y ASADOS AL BARRIL
      </h1>
      <div className="menu_contenido">
        <TarjetaMenu setPedido={setPedido} pedido={pedido}/>
      </div>
    </section>
  );
};
