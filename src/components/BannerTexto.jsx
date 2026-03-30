import { useEffect, useState } from "react";
import "./BannerTexto.css";

function BannerTexto() {

  const mensajes = [
    "Bienvenido a Hornitos",
    "Tradición en cada bocado",
    "Panadería artesanal todos los días",
    "Disfruta el mejor café"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % mensajes.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="banner-texto">
      <h2 key={index}>{mensajes[index]}</h2>
    </div>
  );
}

export default BannerTexto;