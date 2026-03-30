import Navbar from "./components/Navbar";
import BannerTexto from "./components/BannerTexto";
import Carrusel from "./components/Carrusel";
import "./App.css";
import SliderLineal from "./components/SliderLineal";
import Productos from "./components/Productos";
import Mapa from "./components/Mapa";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <div style={{ marginTop: "90px" }}>
        <BannerTexto />
        <Carrusel />
        <SliderLineal />
        <Productos />
         <Mapa />
        <Footer />
      </div>
    </>
  );
}

export default App;