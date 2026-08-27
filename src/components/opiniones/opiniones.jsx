import "./opiniones.css";
import { useState, useEffect } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";
import { db } from "../../firebase/config";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";


export const Opiniones = () => {
  const [calificacion, setCalificacion] = useState(0);
  const [opiniones, setOpiniones] = useState([]);
  const [mensaje, setMensaje] = useState("");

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

  const handleOpinion = async (e, calificacion) => {
    e.preventDefault();

    if (calificacion === 0) {
      setMensaje("vacio");
      return;
    }

    const formulario = e.target;

    const nombre = formulario.nombre.value;
    const comentario = formulario.comentario.value;
    const fecha = new Date();

    const opinion = {
      nombre: nombre,
      calificacion: calificacion,
      comentario: comentario,
      fecha: fecha,
    };

    try {
      await addDoc(collection(db, "opiniones"), opinion);
    } catch (error) {
      console.error(error);
    }

    formulario.reset();
    setCalificacion(0);
    setMensaje("ok");
  };

  const promedio =
    opiniones.length > 0
      ? opiniones.reduce((total, opinion) => total + opinion.calificacion, 0) /
        opiniones.length
      : 0;

  useEffect(() => {
    if (mensaje === "") {
      return;
    }

    const temporizador = setTimeout(() => {
      setMensaje("");
    }, 8000);

    return () => clearTimeout(temporizador);
  }, [mensaje]);

  return (
    <section className="opiniones">
      <h2 className="titulo_principal_opiniones">RESUMEN DE OPINIONES</h2>
      <p className="promedio_opiniones">
        Promedio de opiniones: {promedio.toFixed(1)}
      </p>
      <div className="promedio_estrellas">
        {[1, 2, 3, 4, 5].map((estrella) =>
          estrella <= Math.round(promedio) ? (
            <FaStar key={estrella} className="estrella_promedio_llena" />
          ) : (
            <FaRegStar key={estrella} className="estrella_promedio_vacia" />
          ),
        )}
      </div>
      <div className="contenedor_opiniones_formulario">
        <div className="opiniones_registradas">
          {opiniones.map((opinion) => (
            <article key={opinion.id} className="opinion_mostrada">
              <h4 className="nombre_opinion_mostrada">{opinion.nombre}</h4>
              <p className="fecha_opinion_mostrada">
                {opinion.fecha?.toDate().toLocaleDateString("es-CO")}
              </p>
              <p>{"⭐".repeat(opinion.calificacion)}</p>
              <p className="comentario_opinion_mostrada">
                {opinion.comentario}
              </p>
            </article>
          ))}
        </div>
        <form
          className="formulario_opiniones"
          onSubmit={(e) => {
            handleOpinion(e, calificacion);
          }}
        >
          <h3 className="titulo_formulario_opiniones">VALORANOS!!!!</h3>
          <label className="label_formularo_opiniones">
            Nombre:
            <br />
            <input
              name="nombre"
              type="text"
              className="entrada_nombre_opiniones"
              pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ]+"
              title="Debes ingresar al menos una palabra."
              required
            />
          </label>

          <label className="label_formularo_opiniones">
            Comentario:
            <br />
            <textarea
              name="comentario"
              className="entrada_opinion"
              placeholder="Cuéntanos cómo fue tu experiencia..."
              required
              minLength={10}
              maxLength={300}
            />
          </label>

          <div>
            <p className="label_formularo_opiniones">Calificación:</p>
            {[1, 2, 3, 4, 5].map((estrella) => (
              <button
                key={estrella}
                type="button"
                onClick={() => setCalificacion(estrella)}
                className="estrella"
              >
                {estrella <= calificacion ? (
                  <FaStar className="estrella-activa" />
                ) : (
                  <FaRegStar className="estrella-inactiva" />
                )}
              </button>
            ))}
          </div>

          <button className="boton_comentar_opiniones">ENVIAR</button>
          {mensaje === "vacio" && (
            <p className="mensaje_informativo">
              Por favor indique una calificacion en estrellas entre 1 a 5
            </p>
          )}
          {mensaje === "ok" && (
            <p className="mensaje_informativo">
              Su opinion fue registrada, gracias.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
