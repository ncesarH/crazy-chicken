import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { RouterPrincipal } from "./routers/RouterPrincipal.jsx";
import { BarraNavegacion } from "./components/barraNavegacion/barraNavegacion.jsx";
import { Header } from "./components/header/header.jsx";
import { Opiniones } from "./components/opiniones/opiniones.jsx";
import { Footer } from "./components/footer/footer.jsx";


function App() {
  return (
    <BrowserRouter>
      <BarraNavegacion />
      <Header />
      <RouterPrincipal />
      <Opiniones /> 
      <Footer />
    </BrowserRouter>
  );
}

export default App;
