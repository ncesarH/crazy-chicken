import { useState, useEffect } from "react";
import imagen_bascula from "../../assets/imagenes/bascula.png";
import imagen_utencilios_asado from "../../assets/imagenes/utencilios_asado.png";
import pollo_crazy from "../../assets/imagenes/Pollo_crazy.png";
import "./tarjetaMenu.css";
import { NavLink } from "react-router-dom";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";

export const TarjetaMenu = ({ setPedido, pedido }) => {
  const [platos, setPlatos] = useState([]);
  const [platoSeleccionado, setPlatoSeleccionado] = useState();
  const [mensajeConfirmacion, setMensajeConfirmacion] = useState("");

  //obtener los datos del menu de firebase en platos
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

  const handleClick = (e) => {
    setPlatoSeleccionado(e.target.name);
  };

  const handleSubmit = (e, plato, precio) => {
    e.preventDefault();

    let cantidad = 0;

    if (Number(e.target.cantidad.value) <= 0) {
      cantidad = 1;
    } else if (Number(e.target.cantidad.value) >= 10) {
      cantidad = 10;
    } else {
      cantidad = Number(e.target.cantidad.value);
    }

    const precioTotal = Number(precio) * cantidad;

    const platoExiste = pedido.some((orden) => orden.plato === plato);

    if (platoExiste) {
      setMensajeConfirmacion("No");
      return;
    }

    setPedido((pedidoAnterior) => [
      ...pedidoAnterior,
      {
        plato,
        cantidad,
        precio,
        total: precioTotal,
      },
    ]);

    setMensajeConfirmacion("ok");
  };
  useEffect(() => {
    if (mensajeConfirmacion === "") return;

    const temporizador = setTimeout(() => {
      setMensajeConfirmacion("");
    }, 12000);

    return () => clearTimeout(temporizador);
  }, [mensajeConfirmacion]);

  return (
    <>
      {platos.length === 0 && (
        <p className="mensaje_sin_menu">
          Pronto estara listo, estamos preparando un menu delicioso para ti!!!
        </p>
      )}
      {platos
        .filter((plato) => plato.disponible)
        .map((plato) => {
          return (
            <div className="tarjeta_menu" key={plato.nombre}>
              <img
                src={pollo_crazy}
                alt="logo_crazy_chicken"
                className="imagen_pollo_crazy_tarjeta"
              />

              {plato.promocion && (
                <div className="oferta_tarjeta">OFERTA!!!</div>
              )}
              <div className="seccion1_tarjeta">
                <img
                  src={plato.imagen}
                  alt={plato.nombre}
                  className="imagen_alimento_tarjeta"
                />
              </div>
              <div className="seccion2_tarjeta">
                <img
                  src={imagen_bascula}
                  alt="imagen_de_bascula"
                  className="imagen_bascula_tarjeta"
                />
                <p className="titulo_porcion_tarjeta">PORCION</p>
                <p className="info_gramos_tarjeta">{plato.porcion} gramos</p>
              </div>
              <div className="seccion3_tarjeta">
                <img
                  src={imagen_utencilios_asado}
                  alt=""
                  className="imagen_utencilios_parrilla_tarjeta"
                />
                <h2 className="titulo_plato_tarjeta">{plato.nombre}</h2>
              </div>
              <div className="seccion4_tarjeta">
                <p className="titulo_contenido_tarjeta">★CONTENIDO★</p>
                <ul className="lista_contenido_plato_tarjeta">
                  {plato.contenido.map((item) => (
                    <li key={item} className="li_contenido_tarjeta">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="seccion5_tarjeta">
                <p className="titulo_precio_tarjeta">★PRECIO★</p>
                <p className="valor_plato_tarjeta">
                  ${plato.precio.toLocaleString("es-CO")}
                </p>
                <button
                  name={plato.nombre}
                  className="boton_tarjeta"
                  onClick={(e) => handleClick(e)}
                >
                  Lo quiero!!!
                </button>
              </div>
              {platoSeleccionado === plato.nombre && (
                <form
                  className="menu_cantidad_tarjeta"
                  onSubmit={(e) => handleSubmit(e, plato.nombre, plato.precio)}
                >
                  <p className="titulo_cantidad_tarjeta">Cantidad</p>
                  <div className="contenedor_entradas_tarjeta">
                    <input
                      type="number"
                      className="entrada_cantidad_tarjeta"
                      min="1"
                      max="10"
                      name="cantidad"
                    />
                    <button className="boton_cantidad_tarjeta">
                      Agregar al pedido
                    </button>
                  </div>
                  {mensajeConfirmacion === "ok" && (
                    <p className="Mensaje_confirmacion_tarjeta">
                      Pedido agregado con exito, confirma tu pedido en el menu
                      principal o aqui👇
                      <br />
                      <NavLink to="/pedido" className="link_pedido_tarjeta">
                        Ver mi pedido
                      </NavLink>
                    </p>
                  )}
                  {mensajeConfirmacion === "No" && (
                    <p className="Mensaje_confirmacion_tarjeta">
                      Ya hiciste un pedido de este plato. Puedes editar tu
                      pedido en👉{" "}
                      <NavLink to="/pedido" className="link_pedido_tarjeta">
                        editar mi pedido
                      </NavLink>
                    </p>
                  )}
                </form>
              )}
            </div>
          );
        })}
    </>
  );
};
