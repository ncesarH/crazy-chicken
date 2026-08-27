import { NavLink } from "react-router-dom";
import "./barraNavegacion.css";
import imagen_inicio from "../../assets/imagenes/inicio.png";
import imagen_carrito_compras from "../../assets/imagenes/carrito_compras.png";

export const BarraNavegacion = () => {
  return (
    <nav className="Barra_navegacion">
      <NavLink
        to="./inicio"
        className={({ isActive }) => {
          return isActive ? "link_activado" : "link_barra_navegacion";
        }}
      >
        <img
          src={imagen_inicio}
          alt=""
          className="Imagen_inicio_link_barra_navegacion"
        />
      </NavLink>

      <NavLink to="./nosotros" className={({ isActive }) => {
          return isActive ? "link_activado" : "link_barra_navegacion";
        }}>
        Nosotros
      </NavLink>
      <NavLink to="./pedido" className={({ isActive }) => {
          return isActive ? "link_activado" : "link_barra_navegacion";
        }}>
        <img
          src={imagen_carrito_compras}
          alt=""
          className="Imagen_inicio_link_barra_navegacion"
        />
        Mi pedido
      </NavLink>
    </nav>
  );
};
