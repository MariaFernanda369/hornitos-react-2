import { useState, useEffect } from "react";

export default function Carrusel() {

  const imagenes = [
    "/slider1.png",
    "/slider2.png",
    "/slider3.png",
    "/slider4.png",
    "/slider5.png"
  ];

  const [indice, setIndice] = useState(0);

  // Cambiar imagen automáticamente
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 4000);

    return () => clearInterval(intervalo);
  }, []);

  const siguiente = () => {
    setIndice((indice + 1) % imagenes.length);
  };

  const anterior = () => {
    setIndice(
      indice === 0 ? imagenes.length - 1 : indice - 1
    );
  };

  return (
    <section className="carrusel">

      <img
        src={imagenes[indice]}
        alt="slider"
        className="imagen"
      />

      <button onClick={anterior} className="btn izquierda">
        ‹
      </button>

      <button onClick={siguiente} className="btn derecha">
        ›
      </button>

    </section>
  );
}