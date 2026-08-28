import { useState, useEffect } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import "./gestionMenu.css";

export const GestionMenu = () => {
  const [platos, setPlatos] = useState([]);
  const [agregar, setAgregar] = useState(false);
  const [platoEditando, setPlatoEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");

  // Obtener los datos del menú de Firebase
  useEffect(() => {
    const cancelarSuscripcion = onSnapshot(
      collection(db, "menu"),
      (snapshot) => {
        const listaPlatos = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setPlatos(listaPlatos);
      },
      (error) => {
        console.error("Error obteniendo los productos:", error);
      },
    );

    return () => cancelarSuscripcion();
  }, []);

  // Cerrar sesión

  // Mostrar formulario para agregar
  const handleAgregar = () => {
    setAgregar(true);
  };

  // Agregar plato
  const handleSubmit = async (e) => {
    e.preventDefault();

    const accion = e.nativeEvent.submitter.value;

    // Cancelar
    if (accion === "cancelar") {
      setAgregar(false);
      e.target.reset();
      return;
    }

    //obtener datos del formulario
    const formulario = new FormData(e.target);
    const datos = Object.fromEntries(formulario);

    //obtener la imagen
    const archivo = formulario.get("imagen");

    //realizar validaciones a la imagen
    if (!archivo || archivo.size === 0) {
      alert("Debes seleccionar una imagen");
      return;
    }
    if (!archivo.type.startsWith("image/")) {
      alert("Solo se permiten imágenes");
      return;
    }
    if (archivo.size > 5 * 1024 * 1024) {
      alert("La imagen no puede superar los 5 MB");
      return;
    }

    // FormData para Cloudinary
    const datosCloudinary = new FormData();

    //subir el archivo a Cloudinary
    datosCloudinary.append("file", archivo);
    datosCloudinary.append("upload_preset", "crazy_chicken");

    //solicitar la url de la imagen a cloudinary
    const respuesta = await fetch(
      "https://api.cloudinary.com/v1_1/vaxzxz1c/image/upload",
      {
        method: "POST",
        body: datosCloudinary,
      },
    );
    const resultado = await respuesta.json();

    // Guardar URL y public_id de la imagen en los datos
    datos.imagen = resultado.secure_url;
    datos.public_id = resultado.public_id;
    //convertir el contenido en un array
    datos.contenido = datos.contenido.split(",").map((frase) => frase.trim());
    //convertir a numero los datos numericos
    datos.precio = Number(datos.precio);
    datos.porcion = Number(datos.porcion);
    //convertir a booleanos los datos de si o no
    datos.promocion = datos.promocion === "si";
    datos.disponible = datos.disponible === "si";

    //agregar el plato a la coleccion menu en firestone
    try {
      await addDoc(collection(db, "menu"), datos);

      setMensaje("agregado");

      e.target.reset();
      setAgregar(false);
    } catch (error) {
      console.error("Error agregando el plato:", error);
    }
  };

  //Guardar elemento editado
  const guardarEdicion = async (e) => {
    e.preventDefault();

    const formulario = new FormData(e.target);
    const datos = Object.fromEntries(formulario);

    // Obtener la imagen seleccionada
    const archivo = formulario.get("imagen");

    // Si el usuario seleccionó una nueva imagen
    if (archivo && archivo.size > 0) {
      // Validar que sea una imagen
      if (!archivo.type.startsWith("image/")) {
        alert("Solo se permiten imágenes");
        return;
      }

      // Validar tamaño máximo
      if (archivo.size > 5 * 1024 * 1024) {
        alert("La imagen no puede superar los 5 MB");
        return;
      }

      // FormData para Cloudinary
      const datosCloudinary = new FormData();

      datosCloudinary.append("file", archivo);
      datosCloudinary.append("upload_preset", "crazy_chicken");

      // Subir nueva imagen a Cloudinary
      const respuesta = await fetch(
        "https://api.cloudinary.com/v1_1/vaxzxz1c/image/upload",
        {
          method: "POST",
          body: datosCloudinary,
        },
      );

      const resultado = await respuesta.json();

      // Reemplazar los datos de imagen
      datos.imagen = resultado.secure_url;
      datos.public_id = resultado.public_id;
    } else {
      // No seleccionó una nueva imagen.
      // Eliminamos estos campos para NO modificar
      // la imagen existente en Firestore.
      delete datos.imagen;
      delete datos.public_id;
    }

    // Convertir contenido en array
    datos.contenido = datos.contenido.split(",").map((frase) => frase.trim());

    // Convertir números
    datos.precio = Number(datos.precio);
    datos.porcion = Number(datos.porcion);

    // Convertir booleanos
    datos.promocion = datos.promocion === "si";
    datos.disponible = datos.disponible === "si";

    try {
      // Referencia al documento que estamos editando
      const referenciaPlato = doc(db, "menu", platoEditando.id);

      // Actualizar los datos
      await updateDoc(referenciaPlato, datos);

      setMensaje("editado");

      // Cerrar formulario
      setPlatoEditando(null);
    } catch (error) {
      console.error("Error actualizando el plato:", error);
    }
  };

  // Seleccionar plato para editar
  const handleEditar = (plato) => {
    setPlatoEditando(plato);
  };

  // Cancelar edición
  const cancelarEdicion = () => {
    setPlatoEditando(null);
  };

  // Eliminar plato
  const handleEliminar = async (plato) => {
    const confirmar = window.confirm(
      `¿Estás seguro de eliminar "${plato.nombre}"?`,
    );

    if (!confirmar) {
      return;
    }

    try {
      await deleteDoc(doc(db, "menu", plato.id));
    } catch (error) {
      console.error("Error eliminando el plato:", error);
    }
  };

  useEffect(() => {
    if (mensaje === "") {
      return;
    }

    const temporizador = setTimeout(() => {
      setMensaje("");
    }, 8000);

    return () => clearTimeout(temporizador);
  }, [mensaje]);

  {
    /*RETORNO EN PANTALLA*/
  }

  return (
    <section className="administracion">
      <h3 className="titulo_secundario_administracion">
        PANEL DE GESTION DE MENU
      </h3>
      {/* BOTÓN AGREGAR */}
      <button
        className="boton_agregar_plato_administracion"
        onClick={handleAgregar}
      >
        Agregar plato
      </button>

      {/* FORMULARIO AGREGAR */}
      {agregar && (
        <form
          className="formulario_agregar_plato_administracion"
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <label className="label_formulario_agregar_plato">
            Nombre plato
            <br />
            <input
              type="text"
              className="entrada_formulario_agregar_plato"
              pattern="[A-ZÁÉÍÓÚÑ]+(?:\s+[A-ZÁÉÍÓÚÑ]+)*"
              title="Mínimo una palabra o varias en mayúscula"
              name="nombre"
            />
          </label>

          <label className="label_formulario_agregar_plato">
            Precio
            <br />
            <input
              type="number"
              className="entrada_formulario_agregar_plato"
              min="1000"
              max="80000"
              name="precio"
            />
          </label>

          <label className="label_formulario_agregar_plato">
            Contenido
            <br />
            <input
              type="text"
              className="entrada_formulario_agregar_plato"
              pattern="[0-9a-záéíóúñ]+(?:\s+[0-9a-záéíóúñ]+)*(?:,\s*[0-9a-záéíóúñ]+(?:\s+[0-9a-záéíóúñ]+)*)*"
              title="Escribe frases en minúsculas, con números opcionales y separadas por comas"
              name="contenido"
            />
          </label>

          <label className="label_formulario_agregar_plato">
            Porción
            <br />
            <input
              type="number"
              className="entrada_formulario_agregar_plato"
              min="100"
              max="10000"
              name="porcion"
            />
          </label>

          <label className="label_formulario_agregar_plato">
            Promoción
            <br />
            <input
              type="text"
              className="entrada_formulario_agregar_plato"
              pattern="(si|no)"
              title="Solo se permite escribir si o no en minúsculas"
              name="promocion"
            />
          </label>

          <label className="label_formulario_agregar_plato">
            Disponible
            <br />
            <input
              type="text"
              className="entrada_formulario_agregar_plato"
              pattern="(si|no)"
              title="Solo se permite escribir si o no en minúsculas"
              name="disponible"
            />
          </label>

          <label className="label_formulario_agregar_plato">
            Imagen
            <br />
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="entrada_formulario_agregar_plato"
              name="imagen"
            />
          </label>

          <div>
            <button
              className="boton_formulario_agregar_plato"
              type="submit"
              name="accion"
              value="guardar"
            >
              Guardar
            </button>

            <button
              className="boton_formulario_agregar_plato"
              type="submit"
              name="accion"
              value="cancelar"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {mensaje === "agregado" && (
        <p className="mensaje_administracion">
          Plato agregado correctamente al menu
        </p>
      )}

      {/* SUBTÍTULO */}
      <h3 className="subtitulo_administracion">Platos registrados:</h3>

      {/* TARJETAS DE PLATOS */}
      <div className="platos_disponibles">
        {platos.length === 0 && (
          <p className="mensaje_administracion">
            Aun no has creado tu menu, pulsa agregar plato y empieza
          </p>
        )}
        {platos.map((plato) => {
          return (
            <div key={plato.id} className="plato">
              {/* 
                SI ESTE ES EL PLATO QUE ESTAMOS EDITANDO
                MOSTRAMOS EL FORMULARIO
              */}

              {platoEditando?.id === plato.id ? (
                <form
                  className="formulario_editar_plato_administracion"
                  onSubmit={(e) => guardarEdicion(e)}
                >
                  <label className="label_formulario_agregar_plato">
                    Nombre plato
                    <br />
                    <input
                      type="text"
                      className="entrada_formulario_agregar_plato"
                      name="nombre"
                      defaultValue={plato.nombre}
                      pattern="[A-ZÁÉÍÓÚÑ]+(?:\s+[A-ZÁÉÍÓÚÑ]+)*"
                      title="Mínimo una palabra o varias en mayúscula"
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Precio
                    <br />
                    <input
                      type="number"
                      className="entrada_formulario_agregar_plato"
                      min="1000"
                      max="80000"
                      name="precio"
                      defaultValue={plato.precio}
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Contenido
                    <br />
                    <input
                      type="text"
                      className="entrada_formulario_agregar_plato"
                      name="contenido"
                      defaultValue={plato.contenido.join(", ")}
                      pattern="[0-9a-záéíóúñ]+(?:\s+[0-9a-záéíóúñ]+)*(?:,\s*[0-9a-záéíóúñ]+(?:\s+[0-9a-záéíóúñ]+)*)*"
                      title="Escribe frases en minúsculas, con números opcionales y separadas por comas"
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Porción
                    <br />
                    <input
                      type="number"
                      className="entrada_formulario_agregar_plato"
                      min="100"
                      max="10000"
                      name="porcion"
                      defaultValue={plato.porcion}
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Promoción
                    <br />
                    <input
                      type="text"
                      className="entrada_formulario_agregar_plato"
                      name="promocion"
                      defaultValue={plato.promocion ? "si" : "no"}
                      pattern="(si|no)"
                      title="Solo se permite escribir si o no en minúsculas"
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Disponible
                    <br />
                    <input
                      type="text"
                      className="entrada_formulario_agregar_plato"
                      name="disponible"
                      defaultValue={plato.disponible ? "si" : "no"}
                      pattern="(si|no)"
                      title="Solo se permite escribir si o no en minúsculas"
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Imagen actual: <br />
                    <img
                      src={plato.imagen}
                      alt=""
                      className="imagen_actual_edicion"
                    />
                  </label>

                  <label className="label_formulario_agregar_plato">
                    Seleccione una imagen si desea cambiarla:
                    <br />
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="entrada_formulario_agregar_plato"
                      name="imagen"
                    />
                  </label>

                  <div>
                    <button className="boton_formulario_agregar_plato">
                      Actualizar
                    </button>

                    <button
                      className="boton_formulario_agregar_plato"
                      type="button"
                      onClick={cancelarEdicion}
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              ) : (
                /* INFORMACIÓN NORMAL DEL PLATO */

                <>
                  {mensaje === "editado" && (
                    <p className="mensaje_administracion">
                      Plato editado correctamente
                    </p>
                  )}

                  <p>Nombre: {plato.nombre}</p>

                  <p>Precio: ${plato.precio.toLocaleString("es-CO")}</p>

                  <p>Contenido:</p>

                  <ul>
                    {plato.contenido.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <p>Porción: {plato.porcion} gramos</p>

                  {plato.promocion ? (
                    <p>Promoción: Si</p>
                  ) : (
                    <p>Promoción: No</p>
                  )}

                  {plato.disponible ? (
                    <p>Disponible: Si</p>
                  ) : (
                    <p>Disponible: No</p>
                  )}

                  <p>Imagen:</p>

                  <img
                    src={plato.imagen}
                    alt=""
                    className="imagen_actual_edicion"
                  />

                  <div>
                    <button
                      type="button"
                      className="boton_plato_administracion"
                      onClick={() => handleEditar(plato)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="boton_plato_administracion"
                      onClick={() => handleEliminar(plato)}
                    >
                      Eliminar
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
