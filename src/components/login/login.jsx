import "./login.css";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
export const Login = () => {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      await signInWithEmailAndPassword(auth, correo, contrasena);
      navigate("/admin");
    } catch (error) {
      console.error(error);
      setError("Correo o contraseña incorrectos");
    }
  };

  return (
    <section className="login">
      <form onSubmit={handleSubmit} className="formulario_login">
        <h2 className="titulo_principal_login">Inicia sesión</h2>

        <label className="label_formulario_login">Correo electrónico</label>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="entrada_formulario_login"
          placeholder="Email"
          pattern=".{4,}@.{4,}\..{2,}"
          title="El correo debe tener al menos 4 caracteres antes  y despues del @ y minimo 2 despues del punto"
          required
        />

        <label className="label_formulario_login">Contraseña</label>
        <input
          type="password"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          className="entrada_formulario_login"
          required
        />

        <button type="submit" className="boton_formulario_login">
          Iniciar sesión
        </button>

        {error && <p className="mensaje_error_login">{error}</p>}
      </form>

      <NavLink to="/inicio" className="link_inicio_login">
        Volver a inicio
      </NavLink>
    </section>
  );
};
