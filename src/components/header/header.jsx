import imagen_header from "../../assets/imagenes/Crazy_chicken_logo.png";
import "./header.css";

export const Header = () => {
  return (
    <header className="header">
      <img
        src={imagen_header}
        alt="logo_crazy_chicken"
        className="imagen_header"
      />
      <div className="marquesina">
        <p>🍗 Bienvenidos a la locura del sabor 🍗</p>
      </div>
    </header>
  );
};
