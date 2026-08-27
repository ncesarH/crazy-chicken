import { GestionMenu } from "../gestionMenu/gestionMenu";
import { GestionOpiniones } from "../opiniones/gestionOpiniones";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/config";
import { useState} from "react";
import "./panelAdmin.css";
export const PanelAdmin = () => {
  const [funcion, setFuncion] = useState(false);

  const handleMenu = () => {
    setFuncion(false)
  }

  const handleOpinion = () => {
    setFuncion(true)
    
  }


  const cerrarSesion = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  //RETORNO EN PANTALLA
  return (
    <section className="seccion_administrativa">
      {/* TÍTULO */}
      <h2 className="titulo_principal_administracion">
        PANEL DE ADMINISTRACIÓN
      </h2>

      <h3 className="titulo_secundario_administrativo">
        Bienvenido al panel de Crazy Chicken
      </h3>

      <div className="contenedor_botones">
        <button className="boton_menu_administrativo" onClick={handleMenu}>Gestionar Menu</button>
        <button className="boton_menu_administrativo" onClick={handleOpinion}>
          Gestionar Opiniones
        </button>
      </div>

      {/*Componente para agregar, eliminar o editar platos del menu */}
      {!funcion &&( <GestionMenu />)}
      {funcion &&( <GestionOpiniones />)}



      {/* CERRAR SESIÓN */}
      <button
        onClick={cerrarSesion}
        className="boton_cerrar_sesion_administracion"
      >
        Cerrar sesión
      </button>
    </section>
  );
};
