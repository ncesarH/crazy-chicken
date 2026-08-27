import { Routes, Route } from "react-router-dom";
import { Contenido } from "../components/contenido/contenido.jsx";
import { Nosotros } from "../components/nosotros/nosotros.jsx";
import { Pedido } from "../components/pedido/pedido.jsx";
import { useState } from "react";
import { PanelAdmin } from "../components/panelAdmin/panelAdmin.jsx";
import { RutaProtegida } from "../components/rutaProtegida/rutaProtegida.jsx";
import { Login } from "../components/login/login.jsx";

export const RouterPrincipal = () => {
  const [pedido, setPedido] = useState([]);

  return (
    <section className="contenido-principal-variable">
      <Routes>
        <Route
          path="/"
          element={<Contenido setPedido={setPedido} pedido={pedido} />}
        />
        <Route
          path="/inicio"
          element={<Contenido setPedido={setPedido} pedido={pedido} />}
        />

        <Route path="/nosotros" element={<Nosotros />} />
        <Route
          path="/pedido"
          element={<Pedido pedido={pedido} setPedido={setPedido} />}
        />
        <Route
          path="/admin"
          element={
            <RutaProtegida>
              <PanelAdmin />
            </RutaProtegida>
          }
        />
        <Route path="/login" element={<Login />} />
        
         <Route
          path="*"
          element={<Contenido setPedido={setPedido} pedido={pedido} />}
        />
      </Routes>
    </section>
  );
};
