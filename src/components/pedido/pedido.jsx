import "./pedido.css";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import emailjs from "@emailjs/browser";

export const Pedido = ({ pedido, setPedido }) => {
  //console.log("estoy en pedido");
  //console.log(pedido);
  const [mostarMenuTabla, setMostarMenuTabla] = useState("");
  const [confirmaPedido, setConfirmaPedido] = useState("");

  const totalPedido = pedido.reduce((acumulador, orden) => {
    return acumulador + orden.total;
  }, 0);

  const totalUnidades = pedido.reduce((acumulador, unidades) => {
    return acumulador + unidades.cantidad;
  }, 0);

  const handleEditar = (e) => {
    setMostarMenuTabla(e.target.name);
  };

  const handleSubmit = (e, plato) => {
    e.preventDefault();
    if (e.nativeEvent.submitter.name === "cancelar") {
      setMostarMenuTabla("");
    }
    if (e.nativeEvent.submitter.name === "aceptar") {
      let cantidad = 0;

      if (Number(e.target.entrada_cambiar_cantidad.value) <= 0) {
        cantidad = 1;
      } else if (Number(e.target.entrada_cambiar_cantidad.value) >= 10) {
        cantidad = 10;
      } else {
        cantidad = Number(e.target.entrada_cambiar_cantidad.value);
      }
      setPedido((pedidoAnterior) =>
        pedidoAnterior.map((orden) => {
          if (orden.plato === plato) {
            return {
              ...orden,
              cantidad,
              total: orden.precio * cantidad,
            };
          }

          return orden;
        }),
      );

      setMostarMenuTabla("");
    }
  };

  const handleEliminar = (e) => {
    const platoEliminar = e.target.name;

    setPedido((pedidoAnterior) =>
      pedidoAnterior.filter((orden) => orden.plato !== platoEliminar),
    );
  };

  const handleCheckbox = (e) => {
    if (e.target.checked) {
      setConfirmaPedido("ok");
    } else {
      setConfirmaPedido("");
    }
  };

  const handlePedido = async (e) => {
    e.preventDefault();
    const formulario = e.target;

    const nombre = formulario.nombre.value;
    const telefono = formulario.telefono.value;
    const correo = formulario.correo.value;
    const direccion = formulario.direccion.value;
    const barrio = formulario.barrio.value;

    const productos = pedido
      .map((producto) => {
        return `- ${producto.plato}: precio unidad $${producto.precio.toLocaleString("es-CO")} x${producto.cantidad} = $${producto.total.toLocaleString("es-CO")}`;
      })
      .join("\n");

    console.log(productos);

    const mensaje = `
--------------- NUEVO PEDIDO ---------------

DATOS DEL CLIENTE

Nombre: ${nombre}
WhatsApp: ${telefono}
Correo: ${correo}

DIRECCIÓN DE ENTREGA

Dirección: ${direccion}
Barrio: ${barrio}

PEDIDO

${productos}

--------------------------------------------

Cantidad de productos: ${totalUnidades}

TOTAL DEL PEDIDO: $${totalPedido.toLocaleString("es-CO")}

--------------------------------------------

Muchas gracias por su compra.
`;

    console.log(mensaje);

    //ENVIAR MENSAJE POR WHATSAPP
    const numero = "573225794050"; // Código del país + número
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    //ENVIAR MENSAJE POR CORREO
    const SERVICE_ID = "service_0wtanw4";
    const TEMPLATE_ID = "template_t8chjvi";
    const PUBLIC_KEY = "9N_XimOVoyhIZq5Jt";

    try {
      if (correo) {
        // Correo para el negocio.
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            nombre,
            mensaje,
            email_destinatario: "carlosandrescm1989@gmail.com",
          },
          PUBLIC_KEY,
        );

        // Correo para el cliente.
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            nombre,
            mensaje,
            email_destinatario: correo,
          },
          PUBLIC_KEY,
        );
      } else {
        // Correo para el negocio.
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            nombre,
            mensaje,
            email_destinatario: "carlosandrescm1989@gmail.com",
          },
          PUBLIC_KEY,
        );
      }
      // WhatsApp.
      window.open(url, "_blank");

      setConfirmaPedido("pedido hecho");
      if (correo) {
        alert(
          "Tu pedido se ha enviado correctamente por email, puedes completar tu pedido por la aplicacion de whatsapp",
        );
      } else {
        alert(
          "Tu orden se ha registrado correctamente, puedes completar tu pedido por la aplicacion de whatsapp",
        );
      }

      formulario.reset();
    } catch (error) {
      console.error(error);

      alert(
        "Ha ocurrido un error al enviar tu pedido. Por favor, inténtalo nuevamente.",
      );
    }
  };

  useEffect(() => {
    if (confirmaPedido === "" || confirmaPedido === "ok") return;

    const temporizador = setTimeout(() => {
      setConfirmaPedido("ok");
    }, 15000);

    return () => clearTimeout(temporizador);
  }, [confirmaPedido]);

  return (
    <>
      {pedido.length > 0 && (
        <section className="pedido">
          <h2 className="titulo_principal_pedido">RESUMEN DE PEDIDO</h2>

          <div className="contenedor_tabla">
          <table className="tabla_pedido">
            <thead>
              <tr>
                <th>Plato</th>
                <th>Precio unidad</th>
                <th>Cantidad</th>
                <th>Total</th>
                <th>Editar Cantidad</th>
                <th>Eliminar plato</th>
              </tr>
            </thead>

            <tbody>
              {pedido.map((orden) => (
                <tr key={orden.plato}>
                  <td>{orden.plato}</td>
                  <td>${orden.precio.toLocaleString("es-CO")}</td>
                  <td>{orden.cantidad}</td>
                  <td>${orden.total.toLocaleString("es-CO")}</td>
                  <td className="td_editar_tabla_pedido">
                    <button
                      className="boton_editar_tabla_pedido"
                      name={orden.plato}
                      onClick={(e) => handleEditar(e)}
                    >
                      Editar
                    </button>
                    {mostarMenuTabla === orden.plato && (
                      <form
                        className="form_editar_cantidad_tabla"
                        onSubmit={(e) => handleSubmit(e, orden.plato)}
                      >
                        <p className="mensaje_editar_tabla">
                          Ingresa la cantidad que necesitas
                        </p>
                        <input
                          type="number"
                          className="entrada_editar_tabla"
                          name="entrada_cambiar_cantidad"
                          min="1"
                          max="10"
                        />
                        <br />
                        <button className="boton_aceptar_tabla" name="aceptar">
                          Aceptar
                        </button>
                        <button
                          className="boton_cancelar_tabla"
                          name="cancelar"
                        >
                          Cancelar
                        </button>
                      </form>
                    )}
                  </td>

                  <td className="td_eliminar_tabla_pedido">
                    <button
                      className="boton_eliminar_tabla_pedido"
                      onClick={(e) => handleEliminar(e)}
                      name={orden.plato}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="fila_separadora_tabla_pedido">
                <td colSpan="6"></td>
              </tr>

              <tr>
                <td>Total unidades</td>
                <td>{totalUnidades.toLocaleString("es-CO")}</td>
                <td>Total pedido</td>
                <td>${totalPedido.toLocaleString("es-CO")}</td>
              </tr>
            </tfoot>
          </table>
          </div>
          <NavLink to="/inicio" className="link_menu_sin_pedidos">
            Volver a Menu 😋
          </NavLink>
          <label className="label_confirmacion_pedido">
            <input
              type="checkbox"
              className="entrada_confirmacion_pedido"
              onChange={(e) => handleCheckbox(e)}
            />
            El pedido esta correcto, quiero mi domicilio!!!
          </label>

          {confirmaPedido && (
            <div>
              <p className="Mensaje_formulario_pedido">
                Si tu pedido esta correcto por favor completa los datos para
                finalizar:
              </p>
              <p className="mensaje_advertecia_ubicacion_pedido">
                Tener en cuenta por ahora domicilios solo en Candelaria
              </p>
              <form
                className="formulario_confirmacion_pedido"
                onSubmit={(e) => handlePedido(e)}
              >
                <label className="label_formulario_confirmacion_pedido">
                  Nombre completo
                  <br />
                  <input
                    type="text"
                    placeholder="Nombre"
                    name="nombre"
                    className="entrada_formulario_confirmacion_pedido"
                    pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ]+(\s+[A-Za-zÁÉÍÓÚáéíóúÑñ]+)+"
                    title="Debes ingresar al menos dos palabras."
                    required
                  />
                </label>
                <label className="label_formulario_confirmacion_pedido">
                  WhatsApp
                  <br />
                  <input
                    name="telefono"
                    type="tel"
                    placeholder="WhatsApp"
                    className="entrada_formulario_confirmacion_pedido"
                    pattern="[0-9]{10}"
                    title="Debe contener exactamente 10 números."
                    required
                  />
                </label>
                <label className="label_formulario_confirmacion_pedido">
                  Correo(opcional)
                  <br />
                  <input
                    name="correo"
                    type="email"
                    placeholder="Email"
                    className="entrada_formulario_confirmacion_pedido"
                    pattern=".{4,}@.{4,}\..{2,}"
                    title="El correo debe tener al menos 4 caracteres antes  y despues del @ y minimo 2 despues del punto"
                  />
                </label>
                <label className="label_formulario_confirmacion_pedido">
                  Direccion
                  <br />
                  <input
                    name="direccion"
                    type="text"
                    placeholder="Direccion"
                    className="entrada_formulario_confirmacion_pedido"
                    pattern="^(?=.*[A-Za-zÁÉÍÓÚáéíóúÑñ])(?=.*[0-9]).{10,}$"
                    title="La dirección debe contener letras, números y al menos 10 caracteres."
                    required
                  />
                </label>
                <label className="label_formulario_confirmacion_pedido">
                  Barrio
                  <br />
                  <input
                    name="barrio"
                    type="text"
                    placeholder="Barrio"
                    className="entrada_formulario_confirmacion_pedido"
                    pattern=".*[A-Za-zÁÉÍÓÚáéíóúÑñ]+.*"
                    title="Debes ingresar al menos una palabra."
                    required
                  />
                </label>
                <button className="boton_formulario_confirmacion_pedido">
                  Aceptar
                </button>
              </form>
              {confirmaPedido === "pedido hecho" && (
                <p className="Mensaje_formulario_pedido">
                  Tu pedido se envio correctamente, puedes complementar el
                  pedido via whatsapp, en breve tendras confirmacion. Gracias
                  por escogernos, que lo disfrutes!!!
                </p>
              )}
              <p className="relleno">.</p>
            </div>
          )}
        </section>
      )}
      {pedido.length === 0 && (
        <section className="pedido">
          <h2 className="titulo_principal_pedido">RESUMEN DE PEDIDO</h2>
          <p className="mensaje_sin_pedidos">
            Aun no has hecho ningun pedido!!!, antojate y hazlo aqui
            <br />
            👇
          </p>
          <NavLink to="/inicio" className="link_menu_sin_pedidos">
            Ver Menu 😋
          </NavLink>
          <p className="relleno">.</p>
        </section>
      )}
    </>
  );
};
