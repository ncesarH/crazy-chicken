import {
  collection,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useState, useEffect } from "react";
import { db } from "../../firebase/config";
import "./gestionOpiniones.css";

export const GestionOpiniones = () => {

  const [opiniones, setOpiniones] = useState([]);

  const handleEliminar= async(id) => {

    //confirmar la decision de eliminar la opinion
    const confirmar = window.confirm(
    "¿Está seguro de que desea eliminar esta opinión?"
  );

  if (!confirmar) {
    return;
  }

  //eliminar la opinion con el id
     try {
    await deleteDoc(doc(db, "opiniones", id));
    console.log("Opinión eliminada correctamente");
  } catch (error) {
    console.error("Error al eliminar la opinión:", error);
  }
  }

   //Obtener las opiniones de firebase, se guarda en opiniones
    useEffect(() => {
      const q = query(collection(db, "opiniones"), orderBy("fecha", "desc"));
  
      const cancelarSuscripcion = onSnapshot(q, (snapshot) => {
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
  
        setOpiniones(lista);
      });
  
      return () => cancelarSuscripcion();
    }, []);

    //MOSTRAR EN PANTALLA
  return (
    <section>
      <h3 className="titulo_secundario_administracion">
        PANEL DE GESTION DE OPINIONES
      </h3>

      <h4 className="titulo_secundario_administracion">
        Opiniones registradas:
      </h4>

      <div className="opiniones_registradas_gestion">
          {opiniones.map((opinion) => (
            <article key={opinion.id} className="opinion_mostrada_gestion">
              <h4 className="nombre_opinion_mostrada">{opinion.nombre}</h4>
              <p className="fecha_opinion_mostrada">
                {opinion.fecha?.toDate().toLocaleDateString("es-CO")}
              </p>
              <p>{"⭐".repeat(opinion.calificacion)}</p>
              <p className="comentario_opinion_mostrada">
                {opinion.comentario}
              </p>
              <button className="boton_eliminar_gestion_opiniones" onClick={() => handleEliminar(opinion.id)}>eliminar</button>
            </article>
          ))}
        </div>
    </section>
  )
}
